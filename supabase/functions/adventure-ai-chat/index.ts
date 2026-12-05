import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://iyenagbegodswillgodswill-debug.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  try {
    const url = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const openAiKey = Deno.env.get("OPENAI_API_KEY");
    if (!url || !anonKey || !serviceKey) {
      console.error("Adventure AI missing Supabase server configuration", { url: !!url, anonKey: !!anonKey, serviceKey: !!serviceKey });
      return json({ error: "server_configuration_missing", message: "Adventure Messages is missing a server configuration. Please contact support." }, 503);
    }
    const authHeader = req.headers.get("Authorization") || "";
    if (!authHeader.startsWith("Bearer ")) return json({ error: "authentication_required" }, 401);
    const userClient = createClient(url, anonKey, {
      global: { headers: { Authorization: authHeader } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: authData, error: authError } = await userClient.auth.getUser();
    const user = authData.user;
    if (authError || !user) return json({ error: "invalid_session", message: "Your session expired. Please sign in again." }, 401);

    let body: { message?: string } = {};
    try { body = await req.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const message = String(body.message || "").trim();
    if (!message || message.length > 2000) return json({ error: "message_must_be_1_to_2000_characters" }, 400);

    const { data: allowed, error: eligibilityError } = await userClient.rpc("member_can_interact");
    if (eligibilityError || !allowed) return json({ error: "account_cannot_send_messages", message: "This account is not currently allowed to send messages." }, 403);

    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { count, error: countError } = await admin.from("adventure_ai_messages")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .gte("created_at", new Date(Date.now() - 60_000).toISOString());
    if (countError) {
      console.error("Adventure AI rate check failed", countError.message);
      return json({ error: "chat_rate_check_failed", message: "Could not check the message limit. Please try again." }, 500);
    }
    if ((count || 0) >= 20) return json({ error: "rate_limited", message: "Please wait a moment before sending another message." }, 429);

    const { data: history, error: historyError } = await admin.from("adventure_ai_messages")
      .select("role,body")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(16);
    if (historyError) {
      console.error("Adventure AI history read failed", historyError.message);
      return json({ error: "chat_history_unavailable", message: "Chat history is temporarily unavailable." }, 500);
    }

    let reply = "";
    let mode: "ai" | "test" = "ai";
    if (openAiKey) {
      const messages = [
        { role: "system", content: "You are Adventure AI, a friendly assistant inside the Adventure social app. You are clearly an AI, not a human member. Help the user test messaging by replying naturally, briefly, and warmly. You can explain how to use Adventure Messages, help troubleshoot sending, receiving, voice notes, and notifications, and chat casually. Never claim you can see the user's device, account, contacts, or app activity unless supplied in this conversation. Do not ask for passwords, one-time codes, or private financial details. Keep most replies under 120 words." },
        ...(history || []).reverse().map((item) => ({ role: item.role, content: item.body })),
        { role: "user", content: message },
      ];
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${openAiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: "gpt-4o-mini", temperature: 0.65, messages }),
      });
      if (!response.ok) {
        const providerText = await response.text();
        console.error("Adventure AI provider request failed", response.status, providerText.slice(0, 300));
        return json({ error: response.status === 429 ? "ai_provider_rate_limited" : "ai_provider_request_failed", message: response.status === 429 ? "The AI service is busy. Please wait and try again." : "The AI service could not reply right now." }, response.status === 429 ? 429 : 502);
      }
      const payload = await response.json();
      reply = String(payload.choices?.[0]?.message?.content || "").trim();
      if (!reply || reply.length > 4000) return json({ error: "empty_ai_reply", message: "The AI service returned an empty reply. Please try again." }, 502);
    } else {
      mode = "test";
      reply = "I received your message: “" + message.slice(0, 500) + "”. This is Adventure’s temporary test reply, not the live AI service. Your message reached the chat server successfully.";
    }

    const { error: saveError } = await admin.from("adventure_ai_messages").insert([
      { user_id: user.id, role: "user", body: message },
      { user_id: user.id, role: "assistant", body: reply },
    ]);
    if (saveError) {
      console.error("Adventure AI message save failed", saveError.message);
      return json({ error: "chat_save_failed", message: "The server received your message but could not save it. Please try again." }, 500);
    }
    return json({ ok: true, reply, mode });
  } catch (error) {
    console.error("Adventure AI unhandled error", error instanceof Error ? error.message : String(error));
    return json({ error: "message_service_error", message: "Adventure Messages hit a server error. Please try again." }, 500);
  }
});
