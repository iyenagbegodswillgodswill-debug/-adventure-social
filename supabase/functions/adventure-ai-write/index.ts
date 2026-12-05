import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.0";
const cors = {
  "Access-Control-Allow-Origin": "https://iyenagbegodswillgodswill-debug.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return json({error:"method_not_allowed"},405);
 try{
  const url=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),key=Deno.env.get("OPENAI_API_KEY");
  if(!url||!anon||!service)return json({error:"server_configuration_missing",message:"Writing Assist is temporarily unavailable."},503);
  const auth=req.headers.get("Authorization")||"";
  if(!auth.startsWith("Bearer "))return json({error:"authentication_required",message:"Please sign in again."},401);
  const userClient=createClient(url,anon,{global:{headers:{Authorization:auth}},auth:{persistSession:false,autoRefreshToken:false}});
  const {data:{user},error:authError}=await userClient.auth.getUser();
  if(authError||!user)return json({error:"invalid_session",message:"Your session expired. Sign in again."},401);
  const {data:allowed,error:eligibilityError}=await userClient.rpc("member_can_interact");
  if(eligibilityError||!allowed)return json({error:"not_allowed",message:"This account cannot use writing assist right now."},403);
  const body=await req.json().catch(()=>({}));
  const draft=String(body.text||"").trim(),style=String(body.style||"improve");
  if(!draft||draft.length>2000)return json({error:"invalid_text",message:"Enter a draft of 1 to 2,000 characters."},400);
  const instructions:Record<string,string>={improve:"Improve clarity and flow while preserving the author's meaning and voice.",friendly:"Rewrite in a warm, friendly, natural tone.",professional:"Rewrite in a clear, professional tone.",shorten:"Make it shorter while preserving the key meaning.",expand:"Expand it naturally without inventing facts.",grammar:"Correct grammar, spelling, and punctuation only."};
  if(!instructions[style])return json({error:"invalid_style",message:"Choose a valid writing style."},400);
  if(key){
   const response=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({model:"gpt-4o-mini",temperature:0.4,messages:[{role:"system",content:"You are Adventure Writing Assist. Return only the rewritten draft, with no preamble, quotation marks, or commentary. Preserve facts and do not add unsupported claims."},{role:"user",content:instructions[style]+"\n\nDraft:\n"+draft}]})});
   if(!response.ok){console.error("Writing Assist provider error",response.status,(await response.text()).slice(0,200));return json({error:"provider_error",message:"AI Writing Assist could not respond right now. Please try again."},502);}
   const data=await response.json(),result=String(data.choices?.[0]?.message?.content||"").trim();
   if(!result)return json({error:"empty_reply",message:"AI Writing Assist returned an empty result."},502);
   return json({ok:true,text:result.slice(0,2000),mode:"ai"});
  }
  const basic=draft.replace(/[ \t]+/g," ").replace(/\s+([,.!?;:])/g,"$1").replace(/([.!?]\s+)([a-z])/g,(_,p,c)=>p+c.toUpperCase()).replace(/^([a-z])/,(m)=>m.toUpperCase()).trim();
  return json({ok:true,text:basic,mode:"basic"});
 }catch(e){console.error("Writing Assist error",e instanceof Error?e.message:String(e));return json({error:"write_assist_failed",message:"Writing Assist hit a server error. Please try again."},500);}
});