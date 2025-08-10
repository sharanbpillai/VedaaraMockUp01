// Simple serverless handler that emails or stores inquiries.
// For demo it just returns 200. Replace with SendGrid / Google Sheets or an email service.
export default async function handler(req, res){
  if (req.method !== 'POST') return res.status(405).end()
  // TODO: parse req.body, validate and forward to email/CRM
  return res.status(200).json({ ok: true })
}
