import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { prompt, systemPrompt, context } = await req.json();
    const geminiKey = Deno.env.get("GEMINI_API_KEY");
    const openaiKey = Deno.env.get("OPENAI_API_KEY");

    const fullUserMessage = context
      ? `Book/Catalog Context:\n${String(context).slice(0, 14000)}\n\nUser Request:\n${prompt}`
      : String(prompt || "");

    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: systemPrompt
              ? { parts: [{ text: String(systemPrompt) }] }
              : undefined,
            contents: [{ role: "user", parts: [{ text: fullUserMessage }] }],
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        return new Response(
          JSON.stringify({ error: data?.error?.message || "Gemini request failed" }),
          { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      return new Response(
        JSON.stringify({ configured: true, provider: "supabase-gemini", reply }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (openaiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: Deno.env.get("OPENAI_MODEL") || "gpt-4o-mini",
          messages: [
            ...(systemPrompt ? [{ role: "system", content: String(systemPrompt) }] : []),
            { role: "user", content: fullUserMessage },
          ],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        return new Response(
          JSON.stringify({ error: data?.error?.message || "OpenAI request failed" }),
          { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const reply = data?.choices?.[0]?.message?.content || "";
      return new Response(
        JSON.stringify({ configured: true, provider: "supabase-openai", reply }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({
        configured: false,
        message: "No GEMINI_API_KEY or OPENAI_API_KEY secret set on Supabase Edge Function yet.",
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unknown error" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
