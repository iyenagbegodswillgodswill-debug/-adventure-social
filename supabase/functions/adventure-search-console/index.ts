import { createClient } from "npm:@supabase/supabase-js@2.57.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
function response(body: unknown, status=200) {
  return new Response(JSON.stringify(body), {status,headers:{...corsHeaders,"Content-Type":"application/json"}});
}
function b64url(input: Uint8Array|string) {
  const bytes=typeof input==="string"?new TextEncoder().encode(input):input;
  let binary=""; for(const byte of bytes) binary+=String.fromCharCode(byte);
  return btoa(binary).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_");
}
function pemBytes(pem:string) {
  const body=pem.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g,"");
  const binary=atob(body); return Uint8Array.from(binary,c=>c.charCodeAt(0));
}
async function googleToken(account:{client_email:string;private_key:string}) {
  const now=Math.floor(Date.now()/1000);
  const header=b64url(JSON.stringify({alg:"RS256",typ:"JWT"}));
  const claims=b64url(JSON.stringify({iss:account.client_email,scope:"https://www.googleapis.com/auth/webmasters.readonly",aud:"https://oauth2.googleapis.com/token",iat:now,exp:now+3600}));
  const unsigned=header+"."+claims;
  const key=await crypto.subtle.importKey("pkcs8",pemBytes(account.private_key),{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["sign"]);
  const sig=new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5",key,new TextEncoder().encode(unsigned)));
  const tokenResponse=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({grant_type:"urn:ietf:params:oauth:grant-type:jwt-bearer",assertion:unsigned+"."+b64url(sig)})});
  const tokenBody=await tokenResponse.json();
  if(!tokenResponse.ok||!tokenBody.access_token) throw new Error("Google authentication failed. Check the service-account key.");
  return tokenBody.access_token as string;
}
async function report(token:string,siteUrl:string,body:Record<string,unknown>) {
  const endpoint="https://searchconsole.googleapis.com/webmasters/v3/sites/"+encodeURIComponent(siteUrl)+"/searchAnalytics/query";
  const res=await fetch(endpoint,{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(body)});
  const data=await res.json();
  if(!res.ok) throw new Error(typeof data?.error?.message==="string"?data.error.message.slice(0,400):"Search Console report failed.");
  return data;
}
Deno.serve(async(req:Request)=>{
  if(req.method==="OPTIONS") return new Response("ok",{headers:corsHeaders});
  if(req.method!=="POST") return response({error:"Method not allowed."},405);
  const authorization=req.headers.get("Authorization");
  if(!authorization?.startsWith("Bearer ")) return response({error:"Sign in as the Adventure owner first."},401);
  const url=Deno.env.get("SUPABASE_URL");
  const keys=Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  const anon=Deno.env.get("SUPABASE_ANON_KEY")||(keys?JSON.parse(keys).default:null);
  if(!url||!anon) return response({error:"Supabase function configuration is incomplete."},500);
  const client=createClient(url,anon,{global:{headers:{Authorization:authorization}},auth:{persistSession:false,autoRefreshToken:false}});
  const {data:owner,error:ownerError}=await client.rpc("admin_overview");
  if(ownerError||!owner) return response({error:"Only the authorised Adventure owner can view Search Console analytics."},403);
  const raw=Deno.env.get("GOOGLE_SERVICE_ACCOUNT_JSON");
  const siteUrl=Deno.env.get("GSC_SITE_URL")||"https://iyenagbegodswillgodswill-debug.github.io/-adventure-social/";
  if(!raw) return response({configured:false,requiredSecrets:["GOOGLE_SERVICE_ACCOUNT_JSON"],message:"Search Console access is not yet connected to Adventure Admin."});
  try {
    const account=JSON.parse(raw);
    if(!account.client_email||!account.private_key) throw new Error("Google service-account JSON is missing client_email or private_key.");
    const token=await googleToken(account);
    const end=new Date(Date.now()-3*86400000);
    const start=new Date(end.getTime()-27*86400000);
    const iso=(d:Date)=>d.toISOString().slice(0,10);
    const range={startDate:iso(start),endDate:iso(end)};
    const [summary,daily,queries,countries,pages]=await Promise.all([
      report(token,siteUrl,{...range,dimensions:[],rowLimit:1}),
      report(token,siteUrl,{...range,dimensions:["date"],rowLimit:30}),
      report(token,siteUrl,{...range,dimensions:["query"],rowLimit:10}),
      report(token,siteUrl,{...range,dimensions:["country"],rowLimit:8}),
      report(token,siteUrl,{...range,dimensions:["page"],rowLimit:8})
    ]);
    const totals=summary.rows?.[0]||{clicks:0,impressions:0,ctr:0,position:0};
    return response({
      configured:true,siteUrl,fetchedAt:new Date().toISOString(),range,
      summary:{clicks:totals.clicks||0,impressions:totals.impressions||0,ctr:totals.ctr||0,position:totals.position||0},
      daily:(daily.rows||[]).map((r:any)=>({date:r.keys?.[0],clicks:r.clicks||0,impressions:r.impressions||0})),
      queries:(queries.rows||[]).map((r:any)=>({query:r.keys?.[0],clicks:r.clicks||0,impressions:r.impressions||0,position:r.position||0})),
      countries:(countries.rows||[]).map((r:any)=>({country:r.keys?.[0],clicks:r.clicks||0,impressions:r.impressions||0})),
      pages:(pages.rows||[]).map((r:any)=>({page:r.keys?.[0],clicks:r.clicks||0,impressions:r.impressions||0}))
    });
  } catch(error) {
    console.error("Adventure Search Console error:",error);
    return response({error:error instanceof Error?error.message:"Search Console analytics could not be loaded."},502);
  }
});