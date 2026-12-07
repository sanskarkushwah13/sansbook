import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" }
  });
}

function normalizeIdentifier(channel: string, raw: string) {
  const val = String(raw || "").trim();
  if (channel === "email") return val.toLowerCase();
  const digits = val.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return digits;
  if (digits.length === 10) return `+91${digits}`;
  return digits ? `+${digits}` : "";
}

async function hashCode(identifier: string, code: string, pepper: string) {
  const bytes = new TextEncoder().encode(`${identifier}:${code}:${pepper}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqualHex(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function generateSixDigitOtp() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return String(100000 + (buf[0] % 900000));
}

async function deliverOtp(channel: string, identifier: string, code: string) {
  if (channel === "email") {
    const resendKey = Deno.env.get("RESEND_API_KEY");
    const fromEmail = Deno.env.get("OTP_FROM_EMAIL") || "SansBook Archive <onboarding@resend.dev>";
    if (!resendKey) return { delivered: false, useSupabaseNativeEmail: true };

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: fromEmail,
        to: [identifier],
        subject: `Your SansBook OTP: ${code}`,
        html: `<div style="font-family:sans-serif;padding:16px"><h2>SansBook Archive Login Code</h2><p>Your one-time verification code is:</p><p style="font-size:28px;font-weight:700;letter-spacing:4px">${code}</p><p>This code expires in 5 minutes. Do not share it.</p></div>`
      })
    });
    if (!res.ok) throw new Error("Email OTP provider failed");
    return { delivered: true, provider: "Resend Email OTP" };
  }

  if (channel === "whatsapp") {
    const waToken = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
    const waPhoneId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");
    const waTemplate = Deno.env.get("WHATSAPP_TEMPLATE_NAME");
    if (waToken && waPhoneId) {
      const toDigits = identifier.replace(/^\+/, "");
      const payload = waTemplate
        ? {
            messaging_product: "whatsapp",
            to: toDigits,
            type: "template",
            template: {
              name: waTemplate,
              language: { code: "en" },
              components: [
                { type: "body", parameters: [{ type: "text", text: code }] },
                { type: "button", sub_type: "url", index: "0", parameters: [{ type: "text", text: code }] }
              ]
            }
          }
        : {
            messaging_product: "whatsapp",
            to: toDigits,
            type: "text",
            text: { body: `Your SansBook Archive OTP is ${code}. Valid for 5 minutes.` }
          };
      const res = await fetch(`https://graph.facebook.com/v21.0/${waPhoneId}/messages`, {
        method: "POST",
        headers: { Authorization: `Bearer ${waToken}`, "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("WhatsApp Cloud API delivery failed");
      return { delivered: true, provider: "WhatsApp Cloud API" };
    }

    const twSid = Deno.env.get("TWILIO_ACCOUNT_SID");
    const twTok = Deno.env.get("TWILIO_AUTH_TOKEN");
    const twWaFrom = Deno.env.get("TWILIO_WHATSAPP_FROM");
    if (twSid && twTok && twWaFrom) {
      const form = new URLSearchParams({
        From: twWaFrom.startsWith("whatsapp:") ? twWaFrom : `whatsapp:${twWaFrom}`,
        To: `whatsapp:${identifier}`,
        Body: `Your SansBook Archive OTP is ${code}. Valid for 5 minutes.`
      });
      const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twSid}/Messages.json`, {
        method: "POST",
        headers: {
          Authorization: `Basic ${btoa(`${twSid}:${twTok}`)}`,
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: form.toString()
      });
      if (!res.ok) throw new Error("Twilio WhatsApp delivery failed");
      return { delivered: true, provider: "Twilio WhatsApp" };
    }

    return {
      delivered: false,
      needsProviderSetup: true,
      channel: "whatsapp",
      message: "WhatsApp API provider is not configured on Supabase Secrets yet."
    };
  }

  const twSid = Deno.env.get("TWILIO_ACCOUNT_SID");
  const twTok = Deno.env.get("TWILIO_AUTH_TOKEN");
  const twSmsFrom = Deno.env.get("TWILIO_SMS_FROM");
  if (twSid && twTok && twSmsFrom) {
    const form = new URLSearchParams({
      From: twSmsFrom,
      To: identifier,
      Body: `Your SansBook Archive OTP is ${code}. Valid for 5 minutes.`
    });
    const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twSid}/Messages.json`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${btoa(`${twSid}:${twTok}`)}`,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: form.toString()
    });
    if (!res.ok) throw new Error("SMS OTP delivery failed");
    return { delivered: true, provider: "Twilio SMS" };
  }

  return {
    delivered: false,
    needsProviderSetup: true,
    channel: "sms",
    message: "SMS API provider is not configured on Supabase Secrets yet."
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
  if (!supabaseUrl || !serviceKey) return json({ error: "Server configuration missing" }, 500);

  const admin = createClient(supabaseUrl, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const pepper = Deno.env.get("OTP_PEPPER") || serviceKey;

  try {
    const body = await req.json();
    const action = String(body.action || "");

    if (action === "send_otp") {
      const channel = ["email", "whatsapp", "sms"].includes(body.channel) ? body.channel : "email";
      const identifier = normalizeIdentifier(channel, body.identifier);
      if (channel === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)) {
        return json({ error: "Enter a valid email address" }, 400);
      }
      if (channel !== "email" && !/^\+\d{8,15}$/.test(identifier)) {
        return json({ error: "Enter a valid mobile number with country code (e.g. +919876543210)" }, 400);
      }

      const cooldownIso = new Date(Date.now() - 30_000).toISOString();
      const { data: recent } = await admin
        .from("otp_challenges")
        .select("id")
        .eq("identifier", identifier)
        .eq("channel", channel)
        .gte("created_at", cooldownIso)
        .limit(1);
      if (recent?.length) return json({ error: "Please wait 30 seconds before requesting another OTP." }, 429);

      const code = generateSixDigitOtp();
      const delivery = await deliverOtp(channel, identifier, code);
      if (!delivery.delivered) return json(delivery, 200);

      const codeHash = await hashCode(identifier, code, pepper);
      await admin.from("otp_challenges").insert({
        identifier,
        channel,
        code_hash: codeHash,
        expires_at: new Date(Date.now() + 5 * 60_000).toISOString()
      });
      return json({ delivered: true, provider: delivery.provider, identifier });
    }

    if (action === "verify_otp") {
      const channel = ["email", "whatsapp", "sms"].includes(body.channel) ? body.channel : "email";
      const identifier = normalizeIdentifier(channel, body.identifier);
      const token = String(body.token || "").trim();
      if (!identifier || !/^\d{6}$/.test(token)) return json({ error: "Enter the 6-digit OTP code" }, 400);

      const nowIso = new Date().toISOString();
      const { data: rows } = await admin
        .from("otp_challenges")
        .select("*")
        .eq("identifier", identifier)
        .eq("channel", channel)
        .is("consumed_at", null)
        .gt("expires_at", nowIso)
        .order("created_at", { ascending: false })
        .limit(1);

      const challenge = rows?.[0];
      if (!challenge) return json({ error: "OTP expired or not found. Request a new code." }, 400);
      if (challenge.attempts >= 5) return json({ error: "Too many incorrect attempts. Request a new OTP." }, 429);

      const expectedHash = await hashCode(identifier, token, pepper);
      if (!timingSafeEqualHex(challenge.code_hash, expectedHash)) {
        await admin.from("otp_challenges").update({ attempts: challenge.attempts + 1 }).eq("id", challenge.id);
        return json({ error: "Incorrect OTP code" }, 400);
      }

      await admin.from("otp_challenges").update({ consumed_at: nowIso }).eq("id", challenge.id);

      const safeRole = body.role === "author" ? "author" : "reader";
      const reqName = String(body.displayName || "").trim();
      let existingProfile = null;

      if (channel === "email") {
        const { data } = await admin.from("profiles").select("*").eq("email", identifier).maybeSingle();
        existingProfile = data;
      } else {
        const { data } = await admin.from("profiles").select("*").eq("phone", identifier).maybeSingle();
        existingProfile = data;
      }

      let userId = existingProfile?.id || "";
      let linkEmail = channel === "email" ? identifier : existingProfile?.email || "";
      let isNewUser = false;

      if (!userId && channel === "email") {
        const { data: existingLink } = await admin.auth.admin.generateLink({ type: "magiclink", email: identifier });
        if (existingLink?.user?.id) {
          userId = existingLink.user.id;
          linkEmail = identifier;
        }
      }

      if (!userId) {
        const cleanDigits = identifier.replace(/\D/g, "");
        const fallbackInternalEmail = linkEmail || `m.${cleanDigits}@phone.sansbook.local`;
        const { data: created, error: createErr } = await admin.auth.admin.createUser({
          email: fallbackInternalEmail,
          phone: channel === "email" ? undefined : identifier,
          email_confirm: true,
          phone_confirm: channel !== "email",
          user_metadata: {
            display_name: reqName || (channel === "email" ? identifier.split("@")[0] : `Member ${cleanDigits.slice(-4)}`),
            requested_role: safeRole
          }
        });
        if (createErr) throw createErr;
        userId = created.user.id;
        linkEmail = fallbackInternalEmail;
        isNewUser = true;
      } else if (!linkEmail) {
        const { data: u } = await admin.auth.admin.getUserById(userId);
        linkEmail = u?.user?.email || `m.${identifier.replace(/\D/g, "")}@phone.sansbook.local`;
      }

      if (!existingProfile) {
        const cleanDigits = identifier.replace(/\D/g, "");
        await admin.from("profiles").upsert({
          id: userId,
          display_name: reqName || (channel === "email" ? identifier.split("@")[0] : `Member ${cleanDigits.slice(-4)}`),
          role: safeRole,
          email: channel === "email" ? identifier : null,
          phone: channel === "email" ? null : identifier,
          preferred_channel: `${channel}_otp`
        });
      }

      const { data: linkData, error: linkErr } = await admin.auth.admin.generateLink({
        type: "magiclink",
        email: linkEmail
      });
      if (linkErr) throw linkErr;

      const { data: profileRow } = await admin.from("profiles").select("*").eq("id", userId).maybeSingle();
      return json({
        verified: true,
        token_hash: linkData.properties.hashed_token,
        email: linkEmail,
        account_code: profileRow?.account_code || "",
        is_new_user: isNewUser
      });
    }

    if (action === "resolve_login_id") {
      const rawId = String(body.identifier || "").trim();
      const password = String(body.password || "");
      if (!rawId || !password) return json({ error: "Identifier and password are required" }, 400);

      let loginEmail = "";
      let loginPhone = "";
      if (/^SB-[A-Z0-9]{4,10}$/i.test(rawId)) {
        const { data: prof } = await admin
          .from("profiles")
          .select("id, email, phone")
          .eq("account_code", rawId.toUpperCase())
          .maybeSingle();
        if (!prof) return json({ error: "Invalid account ID or password" }, 401);
        const { data: authUser } = await admin.auth.admin.getUserById(prof.id);
        loginEmail = authUser?.user?.email || prof.email || "";
        loginPhone = authUser?.user?.phone || prof.phone || "";
      } else if (rawId.includes("@")) {
        loginEmail = rawId.toLowerCase();
      } else {
        loginPhone = normalizeIdentifier("whatsapp", rawId);
        const { data: prof } = await admin.from("profiles").select("id").eq("phone", loginPhone).maybeSingle();
        if (prof?.id) {
          const { data: authUser } = await admin.auth.admin.getUserById(prof.id);
          loginEmail = authUser?.user?.email || "";
        }
      }

      const client = createClient(supabaseUrl, anonKey, { auth: { autoRefreshToken: false, persistSession: false } });
      const creds = loginEmail ? { email: loginEmail, password } : { phone: loginPhone, password };
      const { data, error } = await client.auth.signInWithPassword(creds);
      if (error || !data.session) return json({ error: error?.message || "Invalid credentials" }, 401);
      return json({ session: data.session, user: data.user });
    }

    if (action === "admin_create_member" || action === "admin_delete_member") {
      const authHeader = req.headers.get("Authorization") || "";
      const jwt = authHeader.replace(/^Bearer\s+/i, "").trim();
      if (!jwt) return json({ error: "Admin authorization required" }, 401);

      const { data: callerData, error: callerErr } = await admin.auth.getUser(jwt);
      if (callerErr || !callerData?.user) return json({ error: "Invalid admin session" }, 401);

      const { data: callerProf } = await admin
        .from("profiles")
        .select("role")
        .eq("id", callerData.user.id)
        .maybeSingle();
      if (callerProf?.role !== "admin") return json({ error: "Admin role required" }, 403);

      if (action === "admin_delete_member") {
        const targetId = String(body.targetUserId || "").trim();
        if (!targetId) return json({ error: "targetUserId is required" }, 400);
        if (targetId === callerData.user.id) return json({ error: "Cannot delete your own active Admin account" }, 400);
        const { error: delErr } = await admin.auth.admin.deleteUser(targetId);
        if (delErr) return json({ error: delErr.message }, 400);
        return json({ ok: true, deletedUserId: targetId });
      }

      const rawEmail = String(body.email || "").trim().toLowerCase();
      const normPhone = body.phone ? normalizeIdentifier("whatsapp", String(body.phone)) : "";
      if (!rawEmail && !normPhone) return json({ error: "Provide an email address or mobile number" }, 400);

      const role = ["reader", "author", "admin"].includes(body.role) ? body.role : "reader";
      const displayName = String(body.displayName || "").trim() || rawEmail.split("@")[0] || `Member ${normPhone.slice(-4)}`;
      const password = String(body.password || "").trim();
      const internalEmail = rawEmail || `m.${normPhone.replace(/\D/g, "")}@phone.sansbook.local`;

      let existingProf = null;
      if (rawEmail) {
        const { data } = await admin.from("profiles").select("*").eq("email", rawEmail).maybeSingle();
        existingProf = data;
      }
      if (!existingProf && normPhone) {
        const { data } = await admin.from("profiles").select("*").eq("phone", normPhone).maybeSingle();
        existingProf = data;
      }

      let targetUserId = existingProf?.id || "";
      if (!targetUserId && rawEmail) {
        const { data: linkProbe } = await admin.auth.admin.generateLink({ type: "magiclink", email: rawEmail });
        if (linkProbe?.user?.id) targetUserId = linkProbe.user.id;
      }

      if (targetUserId) {
        await admin.auth.admin.updateUserById(targetUserId, {
          ...(rawEmail ? { email: rawEmail, email_confirm: true } : {}),
          ...(normPhone ? { phone: normPhone, phone_confirm: true } : {}),
          ...(password.length >= 6 ? { password } : {})
        });
      } else {
        const { data: created, error: createErr } = await admin.auth.admin.createUser({
          email: internalEmail,
          ...(normPhone ? { phone: normPhone, phone_confirm: true } : {}),
          ...(password.length >= 6 ? { password } : {}),
          email_confirm: true,
          user_metadata: { display_name: displayName, requested_role: role }
        });
        if (createErr) return json({ error: createErr.message }, 400);
        targetUserId = created.user.id;
      }

      const { data: member, error: upsertErr } = await admin
        .from("profiles")
        .upsert({
          id: targetUserId,
          display_name: displayName,
          role,
          email: rawEmail || existingProf?.email || null,
          phone: normPhone || existingProf?.phone || null,
          has_password: password.length >= 6 ? true : Boolean(existingProf?.has_password)
        })
        .select("*")
        .single();
      if (upsertErr) return json({ error: upsertErr.message }, 400);
      return json({ ok: true, member });
    }

    return json({ error: "Unknown action" }, 400);
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : "OTP service error" }, 500);
  }
});
