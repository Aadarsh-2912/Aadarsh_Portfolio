// Serverless version of POST /api/contact (works on Vercel). Same logic as server.js.
const { sendContact } = require('../server-lib/sendContact');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const r = await sendContact(req.body, ip);
    res.status(r.status).json(r.ok ? { success: true } : { error: r.error });
  } catch (e) {
    console.error('contact mail failed:', e.message);
    res.status(500).json({ error: 'Could not send the message.' });
  }
};
