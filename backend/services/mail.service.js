import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let cachedTransporter = null;

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

function getTransporter() {
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });
  }
  return cachedTransporter;
}

export async function sendContactEmail(record) {
  const transporter = getTransporter();

  const safeName = escapeHtml(record.name);
  const safeEmail = escapeHtml(record.email);
  const safeSubject = escapeHtml(record.subject);
  const safeMessage = escapeHtml(record.message).replace(/\n/g, '<br />');

  await transporter.sendMail({
    from: env.smtp.from,
    to: env.smtp.to,
    replyTo: record.email,
    subject: `[Portfolio Contact] ${record.subject}`,
    text: [
      `New message from ${record.name} <${record.email}>`,
      `Subject: ${record.subject}`,
      `Submitted: ${record.submittedAt}`,
      '',
      record.message,
    ].join('\n'),
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; max-width: 600px;">
        <h2 style="margin-bottom: 8px;">New Portfolio Contact Message</h2>
        <p style="margin: 4px 0;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> ${safeEmail}</p>
        <p style="margin: 4px 0;"><strong>Subject:</strong> ${safeSubject}</p>
        <p style="margin: 4px 0;"><strong>Submitted:</strong> ${escapeHtml(record.submittedAt)}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p style="line-height: 1.6;">${safeMessage}</p>
      </div>
    `,
  });
}
