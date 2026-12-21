const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Content-Type": "application/json; charset=utf-8"
};

const feeds = [
  { name: "BBC News Africa", url: "https://feeds.bbci.co.uk/news/world/africa/rss.xml" },
  { name: "Africanews", url: "https://www.africanews.com/feed/rss" },
  { name: "Premium Times", url: "https://www.premiumtimesng.com/feed" },
  { name: "The Guardian Africa", url: "https://www.theguardian.com/world/africa/rss" },
  { name: "France 24 Africa", url: "https://www.france24.com/en/africa/rss" }
];

let cached: { at: number; items: unknown[] } | null = null;

function decode(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
}
function clean(value: string) {
  return decode(value).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
function tag(block: string, name: string) {
  const lower = block.toLowerCase();
  const open = "<" + name.toLowerCase();
  const start = lower.indexOf(open);
  if (start < 0) return "";
  const openEnd = lower.indexOf(">", start);
  if (openEnd < 0) return "";
  const close = lower.indexOf("</" + name.toLowerCase() + ">", openEnd + 1);
  if (close < 0) return "";
  return decode(block.slice(openEnd + 1, close));
}
function attr(tagText: string, name: string) {
  return tagText.match(new RegExp(name + String.raw`=["']([^"']+)["']`, "i"))?.[1] || "";
}
function validMedia(value: string) {
  try {
    const url = new URL(decode(value).trim());
    return url.protocol === "https:" ? url.href : null;
  } catch { return null; }
}
function imageOf(block: string) {
  const candidates: string[] = [];
  for (const match of block.matchAll(/<(media:content|media:thumbnail|enclosure)[^>]*>/gi)) {
    const t = match[0], kind = match[1].toLowerCase();
    const type = attr(t, "type").toLowerCase(), medium = attr(t, "medium").toLowerCase();
    const url = attr(t, "url") || attr(t, "href");
    // RSS media:thumbnail is an image by definition, even when its URL has no file extension.
    // Some publishers also omit MIME type and medium on image media:content entries.
    if (url && (kind === "media:thumbnail" || type.startsWith("image/") || medium === "image" || /\.(jpe?g|png|webp|gif|avif)(?:[?#]|$)/i.test(url))) candidates.push(url);
  }
  const html = tag(block, "content:encoded") || tag(block, "description") || tag(block, "summary") || "";
  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const t = match[0];
    candidates.push(attr(t, "src") || attr(t, "data-src") || attr(t, "data-original") || attr(t, "data-lazy-src") || attr(t, "data-srcset") || attr(t, "srcset").split(",")[0].trim().split(/\s+/)[0]);
  }
  for (const candidate of candidates) {
    const url = validMedia(candidate);
    if (url) return url;
  }
  return null;
}
function videoOf(block: string) {
  for (const match of block.matchAll(/<(?:media:content|enclosure)[^>]*>/gi)) {
    const t = match[0], type = attr(t, "type").toLowerCase(), medium = attr(t, "medium").toLowerCase();
    const url = attr(t, "url") || attr(t, "href");
    if ((type.startsWith("video/") || medium === "video" || /\.(mp4|webm|ogg)(?:[?#]|$)/i.test(url)) && url) {
      const safe = validMedia(url);
      if (safe) return safe;
    }
  }
  return null;
}

async function articleImageOf(articleUrl: string) {
  try {
    const response = await fetch(articleUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; AdventureNews/1.0)" },
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return null;
    const html = (await response.text()).slice(0, 1500000);
    for (const match of html.matchAll(/<meta\\b[^>]*>/gi)) {
      const meta = match[0];
      const key = (attr(meta, "property") || attr(meta, "name") || "").toLowerCase();
      if (key === "og:image" || key === "og:image:secure_url" || key === "twitter:image" || key === "twitter:image:src") {
        const image = validMedia(attr(meta, "content"));
        if (image) return image;
      }
    }
    return null;
  } catch { return null; }
}

async function loadFeed(feed: { name: string; url: string }) {
  try {
    const response = await fetch(feed.url, {
      headers: { "User-Agent": "AdventureNews/1.0 (+https://iyenagbegodswillgodswill-debug.github.io/-adventure-social/)" },
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) return [];
    const xml = await response.text();
    const blocks = [...xml.matchAll(/<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)];
    return blocks.slice(0, 25).map(match => {
      const block = match[2];
      const linkTag = block.match(/<link[^>]+href=[\"']([^\"']+)[\"'][^>]*\/?\s*>/i)?.[1];
      const link = clean(tag(block, "link")) || linkTag || clean(tag(block, "guid"));
      const title = clean(tag(block, "title"));
      const content = tag(block, "content:encoded");
      const summary = clean(tag(block, "description") || tag(block, "summary") || content || tag(block, "content"));
      const published = clean(tag(block, "pubDate") || tag(block, "published") || tag(block, "updated"));
      if (!title || !link || !/^https:\/\//i.test(link)) return null;
      let host = "";
      try { host = new URL(link).hostname.replace(/^www\./, ""); } catch { return null; }
      return {
        id: link, title, summary: summary.slice(0, 700), publisher: feed.name,
        domain: host, url: link, image: imageOf(block), video: videoOf(block),
        published: published || null
      };
    }).filter(Boolean);
  } catch { return []; }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "GET") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: cors });
  const now = Date.now();
  if (cached && now - cached.at < 60 * 1000) {
    return new Response(JSON.stringify({ items: cached.items, cached: true }), {
      headers: { ...cors, "Cache-Control": "public, max-age=120, s-maxage=300" }
    });
  }
  const batches = await Promise.all(feeds.map(loadFeed));
  const seen = new Set<string>();
  const items = batches.flat().filter((item: any) => {
    if (!item || seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  }).sort((a: any, b: any) => {
    return (Date.parse(b.published || "") || 0) - (Date.parse(a.published || "") || 0);
  }).slice(0, 80);

  // Many publishers omit images from RSS but expose the real story image in Open Graph metadata.
  // Resolve missing images for the newest stories with bounded concurrency; never invent news imagery.
  const missingImages = items.filter((item: any) => !item.image).slice(0, 30);
  let cursor = 0;
  const workers = Array.from({ length: 5 }, async () => {
    while (cursor < missingImages.length) {
      const item = missingImages[cursor++];
      item.image = await articleImageOf(item.url);
    }
  });
  await Promise.all(workers);
  console.log("Adventure News media diagnostics", JSON.stringify({
    stories: items.length,
    images: items.filter((item: any) => !!item.image).length,
    videos: items.filter((item: any) => !!item.video).length,
    publishers: feeds.map(feed => ({
      name: feed.name,
      stories: items.filter((item: any) => item.publisher === feed.name).length,
      images: items.filter((item: any) => item.publisher === feed.name && !!item.image).length,
      videos: items.filter((item: any) => item.publisher === feed.name && !!item.video).length
    }))
  }));
  if (items.length) cached = { at: now, items };
  return new Response(JSON.stringify({ items, cached: false, updatedAt: new Date().toISOString() }), {
    headers: { ...cors, "Cache-Control": "public, max-age=120, s-maxage=300" }
  });
});
