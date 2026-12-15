// Sends the contact-form message to the portfolio owner through Google SMTP.
// Needs GMAIL_USER and GMAIL_APP_PASSWORD (a Google "App password", not the account password).
const nodemailer = require('nodemailer');

const clean = (v, max) => String(v || '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const hits = new Map(); // ip -> timestamps, simple abuse guard
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

let transporter;
function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
    });
  }
  return transporter;
}

async function sendContact(body, ip) {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    return { status: 500, error: 'Mail is not configured on the server.' };
  }
  if (body && body._honey) return { status: 200, ok: true }; // bot: pretend success
  if (limited(ip || 'unknown')) return { status: 429, error: 'Too many messages. Try again later.' };

  const name = clean(body?.name, 100);
  const email = clean(body?.email, 200);
  const message = String(body?.message || '').trim().slice(0, 5000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) return { status: 400, error: 'Please fill in every field.' };

  await getTransporter().sendMail({
    from: `"Portfolio contact form" <${process.env.GMAIL_USER}>`,
    to: process.env.CONTACT_TO || process.env.GMAIL_USER,
    replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
    subject: `Portfolio message from ${name}`,
    text: `From: ${name} <${email}>\n\n${message}`,
    html: `<p><b>From:</b> ${esc(name)} &lt;${esc(email)}&gt;</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
  });
  return { status: 200, ok: true };
}

module.exports = { sendContact };
