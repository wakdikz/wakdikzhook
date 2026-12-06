
export default async function handler(req, res) {
  const secret = process.env.WEBHOOK_SECRET;

  if (req.method !== "POST") {
    return res.status(405).json({ error: "POST only" });
  }

  if (!secret || req.headers["x-webhook-secret"] !== secret) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const body = req.body;

  if (!body || !body.fish_name) {
    return res.status(400).json({ error: "Invalid fish data" });
  }

  // Endpoint penerima sudah aktif.
  // Penyimpanan permanen akan ditambahkan berikutnya.
  return res.status(200).json({
    success: true,
    received: body.fish_name
  });
}
