import nodemailer from 'nodemailer';
import { SITE_CONFIG } from '@/data/portfolio';
import type { ContactAnalysis, ContactPayload } from '@/lib/contact-analyzer';
import { escapeHtml } from '@/lib/escape-html';

export interface EmailDeliveryResult {
  mode: 'smtp' | 'resend' | 'log';
}

export class ContactTransportUnavailable extends Error {}

function formatCategory(category: string): string {
  const normalized = category.replaceAll('_', ' ');
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

function buildContactEmailHtml(payload: ContactPayload, analysis: ContactAnalysis): string {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const emailLink = encodeURIComponent(payload.email).replace('%40', '@');
  const safeSubject = escapeHtml(payload.subject?.trim() || '(Tidak ada subjek)');
  const safeCategory = escapeHtml(formatCategory(analysis.category));
  const safeMessage = escapeHtml(payload.message);
  const safeTech =
    analysis.technologies.length > 0 ? escapeHtml(analysis.technologies.join(', ')) : 'Umum';

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f4f4;
      color: #333;
      line-height: 1.6;
      margin: 0;
      padding: 16px;
    }
    .container {
      max-width: 600px;
      margin: 20px auto;
      background: #fff;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .header {
      border-bottom: 3px solid #0C0C0C;
      padding-bottom: 10px;
      margin-bottom: 20px;
    }
    h2 {
      margin: 0;
      color: #0C0C0C;
    }
    .detail-row {
      margin-bottom: 10px;
    }
    .label {
      font-weight: bold;
      color: #444;
    }
    .message-box {
      background: #f5f5f5;
      padding: 15px;
      border-left: 4px solid #0C0C0C;
      margin-top: 15px;
      white-space: pre-wrap;
    }
    .footer {
      margin-top: 30px;
      font-size: 12px;
      color: #888;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>Pesan Baru dari Portofolio</h2>
    </div>

    <div class="detail-row">
      <span class="label">Nama Pengirim:</span> ${safeName}
    </div>
    <div class="detail-row">
      <span class="label">Email:</span> <a href="mailto:${emailLink}">${safeEmail}</a>
    </div>
    <div class="detail-row">
      <span class="label">Subjek:</span> ${safeSubject}
    </div>

    <div class="detail-row" style="margin-top: 15px;">
      <span class="label">Kategori:</span> ${safeCategory} (Prioritas ${analysis.priority}/5 · Konteks: ${safeTech})
    </div>

    <div class="detail-row" style="margin-top: 20px;">
      <span class="label">Isi Pesan:</span>
      <div class="message-box">${safeMessage}</div>
    </div>

    <div class="footer">
      Pesan ini dikirim secara otomatis dari formulir kontak website portofolio Anda.
      <br />
      Untuk membalas, Anda bisa langsung me-reply email ini.
    </div>
  </div>
</body>
</html>`;
}

/**
 * Delivers a portfolio contact inquiry via configured SMTP, Resend API, or
 * local server logging during development when mail credentials are absent.
 */
export async function sendContactNotification(
  payload: ContactPayload,
  analysis: ContactAnalysis
): Promise<EmailDeliveryResult> {
  const recipient = process.env.CONTACT_EMAIL_TO || SITE_CONFIG.email;
  const mailSubject = `Ada Pesan Portofolio Baru dari ${payload.name.replace(/\s+/g, ' ')}`;
  const html = buildContactEmailHtml(payload, analysis);
  const text = [
    `Nama: ${payload.name}`,
    `Email: ${payload.email}`,
    `Subjek: ${payload.subject ?? '(Tidak ada subjek)'}`,
    `Kategori: ${formatCategory(analysis.category)} (prioritas ${analysis.priority}/5)`,
    '',
    payload.message,
  ].join('\n');

  const smtpHost = process.env.SMTP_HOST?.trim();
  if (smtpHost) {
    const port = Number.parseInt(process.env.SMTP_PORT || '587', 10);
    const secure = process.env.SMTP_SECURE === 'true' || port === 465;
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isNaN(port) ? 587 : port,
      secure,
      connectionTimeout: 5_000,
      greetingTimeout: 5_000,
      socketTimeout: 10_000,
      ...(user && pass ? { auth: { user, pass } } : {}),
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || user || `"Portfolio" <${recipient}>`,
      to: recipient,
      replyTo: payload.email,
      subject: mailSubject,
      html,
      text,
    });

    return { mode: 'smtp' };
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.SMTP_FROM || 'Portfolio <onboarding@resend.dev>',
        to: [recipient],
        reply_to: payload.email,
        subject: mailSubject,
        html,
        text,
      }),
    });

    if (!response.ok) {
      await response.body?.cancel().catch(() => undefined);
      throw new Error(`Resend delivery failed (${response.status}).`);
    }

    return { mode: 'resend' };
  }

  if (process.env.NODE_ENV === 'production') {
    throw new ContactTransportUnavailable('No email transport is configured.');
  }

  console.info('[contact] development delivery simulated');

  return { mode: 'log' };
}
