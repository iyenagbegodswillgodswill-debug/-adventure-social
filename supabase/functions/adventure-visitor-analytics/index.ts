import { createClient } from "npm:@supabase/supabase-js@2.57.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function response(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function base64url(input: Uint8Array | string) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function pemToBytes(pem: string) {
  const body = pem.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g, "");
  const binary = atob(body);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function googleAccessToken(serviceAccount: { client_email: string; private_key: string }) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: "https://www.googleapis.com/auth/analytics.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  }));
  const unsigned = header + "." + claims;
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToBytes(serviceAccount.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = new Uint8Array(await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(unsigned),
  ));
  const assertion = unsigned + "." + base64url(signature);
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  const tokenBody = await tokenResponse.json();
  if (!tokenResponse.ok || !tokenBody.access_token) {
    throw new Error("Google authentication failed. Check the service-account key and Google Analytics permissions.");
  }
  return tokenBody.access_token as string;
}

async function runReport(token: string, propertyId: string, body: Record<string, unknown>) {
  const result = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
  );
  const data = await result.json();
  if (!result.ok) {
    const message = typeof data?.error?.message === "string"
      ? data.error.message.slice(0, 500)
      : "Google Analytics report request failed.";
    throw new Error(message);
  }
  return data;
}

function rows(report: any) {
  return (report?.rows || []).map((row: any) => ({
    dimensions: (row.dimensionValues || []).map((value: any) => value.value),
    metrics: (row.metricValues || []).map((value: any) => Number(value.value || 0)),
  }));
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return response({ error: "Method not allowed." }, 405);

  const authorization = req.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return response({ error: "Sign in as the Adventure owner first." }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const publishableKeys = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY") ||
    (publishableKeys ? JSON.parse(publishableKeys).default : null);
  if (!supabaseUrl || !anonKey) return response({ error: "Supabase function configuration is incomplete." }, 500);

  const ownerClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: ownerCheck, error: ownerError } = await ownerClient.rpc("admin_overview");
  if (ownerError || !ownerCheck) return response({ error: "Only the authorised Adventure owner can view visitor analytics." }, 403);

  const propertyId = Deno.env.get("GA4_PROPERTY_ID");
  const serviceAccountRaw = Deno.env.get("GOOGLE_SERVICE_ACCOUNT_JSON");
  if (!propertyId || !serviceAccountRaw) {
    return response({
      configured: false,
      requiredSecrets: ["GA4_PROPERTY_ID", "GOOGLE_SERVICE_ACCOUNT_JSON"],
      message: "Google Analytics access is not connected to Adventure Admin yet.",
    }, 200);
  }

  try {
    const serviceAccount = JSON.parse(serviceAccountRaw);
    if (!serviceAccount.client_email || !serviceAccount.private_key) {
      return response({ error: "The Google service-account JSON is missing client_email or private_key." }, 503);
    }
    const token = await googleAccessToken(serviceAccount);
    const dateRanges = [{ startDate: "7daysAgo", endDate: "today" }];
    const base = { dateRanges };
    const [summary, daily, countries, sources, devices, newReturning, realtime] = await Promise.all([
      runReport(token, propertyId, { ...base, metrics: [{ name: "activeUsers" }, { name: "newUsers" }, { name: "sessions" }] }),
      runReport(token, propertyId, { ...base, dimensions: [{ name: "date" }], metrics: [{ name: "activeUsers" }, { name: "newUsers" }, { name: "sessions" }], orderBys: [{ dimension: { dimensionName: "date" } }] }),
      runReport(token, propertyId, { ...base, dimensions: [{ name: "country" }], metrics: [{ name: "activeUsers" }], orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }], limit: 8 }),
      runReport(token, propertyId, { ...base, dimensions: [{ name: "sessionSourceMedium" }], metrics: [{ name: "sessions" }, { name: "activeUsers" }], orderBys: [{ metric: { metricName: "sessions" }, desc: true }], limit: 8 }),
      runReport(token, propertyId, { ...base, dimensions: [{ name: "deviceCategory" }], metrics: [{ name: "activeUsers" }], orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }], limit: 5 }),
      runReport(token, propertyId, { ...base, dimensions: [{ name: "newVsReturning" }], metrics: [{ name: "activeUsers" }, { name: "sessions" }] }),
      fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runRealtimeReport`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ metrics: [{ name: "activeUsers" }] }),
      }).then(async (res) => {
        if (!res.ok) return { rows: [] };
        return await res.json();
      }),
    ]);
    const summaryRow = rows(summary)[0] || { metrics: [0, 0, 0] };
    const returningRows = rows(newReturning);
    const findGroup = (name: string) => returningRows.find((row: any) => row.dimensions[0]?.toLowerCase() === name);
    return response({
      configured: true,
      propertyId,
      fetchedAt: new Date().toISOString(),
      reportingTimezone: summary?.metadata?.timeZone || null,
      summary: {
        activeUsers7d: summaryRow.metrics[0] || 0,
        newUsers7d: summaryRow.metrics[1] || 0,
        sessions7d: summaryRow.metrics[2] || 0,
        returningUsers7d: findGroup("returning")?.metrics[0] || 0,
      },
      realtimeActiveUsers: rows(realtime)[0]?.metrics[0] || 0,
      daily: rows(daily).map((row: any) => ({ date: row.dimensions[0], activeUsers: row.metrics[0], newUsers: row.metrics[1], sessions: row.metrics[2] })),
      countries: rows(countries).map((row: any) => ({ country: row.dimensions[0], activeUsers: row.metrics[0] })),
      sources: rows(sources).map((row: any) => ({ source: row.dimensions[0], sessions: row.metrics[0], activeUsers: row.metrics[1] })),
      devices: rows(devices).map((row: any) => ({ device: row.dimensions[0], activeUsers: row.metrics[0] })),
    });
  } catch (error) {
    console.error("Adventure visitor analytics error:", error);
    return response({ error: error instanceof Error ? error.message : "Visitor analytics could not be loaded." }, 502);
  }
});
