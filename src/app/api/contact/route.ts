import { randomUUID } from 'node:crypto';
import { isIP } from 'node:net';
import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/data/portfolio';
import { analyzeContactPayload, type ContactPayload } from '@/lib/contact-analyzer';
import { ContactTransportUnavailable, sendContactNotification } from '@/lib/contact-mailer';
import { escapeHtml } from '@/lib/escape-html';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_BODY_BYTES = 48 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_DELIVERIES_PER_WINDOW = 60;
const MAX_DELIVERIES_PER_IP = 5;
let rateWindowEndsAt = 0;
let deliveryAttempts = 0;
const attemptsByIp = new Map<string, number>();

function reserveDelivery(request: Request): number | null {
  const now = Date.now();
  if (now >= rateWindowEndsAt) {
    rateWindowEndsAt = now + RATE_WINDOW_MS;
    deliveryAttempts = 0;
    attemptsByIp.clear();
  }

  // Trust an address only when the deployment's proxy overwrites this header.
  const trustedHeader = process.env.CONTACT_TRUSTED_IP_HEADER?.trim();
  const address = trustedHeader ? request.headers.get(trustedHeader)?.trim() : undefined;
  const ip = address && isIP(address) ? address : undefined;
  const ipAttempts = ip ? attemptsByIp.get(ip) ?? 0 : 0;
  if (deliveryAttempts >= MAX_DELIVERIES_PER_WINDOW || ipAttempts >= MAX_DELIVERIES_PER_IP) {
    return Math.ceil((rateWindowEndsAt - now) / 1000);
  }

  deliveryAttempts += 1;
  if (ip) attemptsByIp.set(ip, ipAttempts + 1);
  return null;
}

type ParsedBody =
  | { status: 200; data: Record<string, unknown> }
  | { status: 400 }
  | { status: 413 };

async function parseRequestBody(request: Request): Promise<ParsedBody> {
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) {
    return { status: 413 };
  }
  if (!request.body) return { status: 400 };

  const reader = request.body.getReader();
  const bytes = new Uint8Array(MAX_BODY_BYTES);
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.byteLength > MAX_BODY_BYTES) {
        void reader.cancel().catch(() => undefined);
        return { status: 413 };
      }
      bytes.set(value, length);
      length += value.byteLength;
    }

    const contentType = request.headers.get('content-type') ?? '';
    const body = new Response(bytes.subarray(0, length), {
      headers: { 'Content-Type': contentType },
    });
    const mediaType = contentType.split(';', 1)[0].trim().toLowerCase();
    if (
      mediaType === 'multipart/form-data' ||
      mediaType === 'application/x-www-form-urlencoded'
    ) {
      const formData = await body.formData();
      return {
        status: 200,
        data: {
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
        },
      };
    }

    const parsed: unknown = await body.json();
    return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
      ? { status: 200, data: parsed as Record<string, unknown> }
      : { status: 400 };
  } catch {
    return { status: 400 };
  } finally {
    reader.releaseLock();
  }
}

function validateContactPayload(
  raw: Record<string, unknown>
): { data: ContactPayload; errors: null } | { data: null; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const subject = typeof raw.subject === 'string' ? raw.subject.trim() : '';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';

  if (!name) {
    errors.name = 'Nama wajib diisi.';
  } else if (name.length > 120) {
    errors.name = 'Nama maksimal 120 karakter.';
  }

  if (!email) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (email.length > 180 || !EMAIL_REGEX.test(email)) {
    errors.email = 'Format alamat email tidak valid.';
  }

  if (subject.length > 160) {
    errors.subject = 'Subjek maksimal 160 karakter.';
  }

  if (!message) {
    errors.message = 'Pesan wajib diisi.';
  } else if (message.length < 10) {
    errors.message = 'Pesan minimal 10 karakter.';
  } else if (message.length > 3000) {
    errors.message = 'Pesan maksimal 3000 karakter.';
  }

  if (Object.keys(errors).length > 0) {
    return { data: null, errors };
  }

  return {
    data: {
      name,
      email,
      subject: subject || undefined,
      message,
    },
    errors: null,
  };
}

function contactResponse(
  request: Request,
  status: number,
  body: { message: string; errors?: Record<string, string> } & Record<string, unknown>,
  retryAfter?: number
) {
  const headers = new Headers({
    'Cache-Control': 'no-store',
    Vary: 'Accept',
    'X-Robots-Tag': 'noindex',
  });
  if (retryAfter !== undefined) headers.set('Retry-After', String(retryAfter));
  const accepts = request.headers.get('accept') ?? '';
  const contentType = request.headers.get('content-type') ?? '';
  if (
    !accepts.includes('text/html') ||
    accepts.includes('application/json') ||
    contentType.includes('application/json')
  ) {
    return NextResponse.json(body, { status, headers });
  }

  const title = status < 400 ? 'Status pesan' : 'Pesan belum terkirim';
  const errors = body.errors ? Object.values(body.errors) : [];
  const details = errors.length
    ? `<ul>${errors.map((error) => `<li>${escapeHtml(error)}</li>`).join('')}</ul>`
    : `<p>${escapeHtml(body.message)}</p>`;
  headers.set('Content-Type', 'text/html; charset=utf-8');

  return new Response(
    `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Rafli Maulana</title>
  <style>
    body { font: 1rem/1.6 system-ui, sans-serif; margin: 0; padding: 3rem 1.25rem; }
    main { max-width: 38rem; margin: auto; }
    a { color: inherit; text-underline-offset: .2em; }
  </style>
</head>
<body>
  <main>
    <h1>${title}</h1>
    ${details}
    <p><a href="/#contact">Kembali ke formulir kontak</a></p>
    <p><a href="mailto:${escapeHtml(SITE_CONFIG.email)}">Hubungi Rafli lewat email</a></p>
  </main>
</body>
</html>`,
    { status, headers }
  );
}

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return contactResponse(request, 403, { message: 'Buka formulir dari halaman portofolio.' });
  }

  const parsed = await parseRequestBody(request);
  if (parsed.status === 413) {
    return contactResponse(request, 413, { message: 'Ukuran kiriman melebihi batas.' });
  }
  if (parsed.status === 400) {
    return contactResponse(request, 400, { message: 'Format kiriman tidak valid.' });
  }

  const validation = validateContactPayload(parsed.data);
  if (!validation.data) {
    return contactResponse(request, 422, {
      message: Object.values(validation.errors)[0],
      errors: validation.errors,
    });
  }

  const retryAfter = reserveDelivery(request);
  if (retryAfter !== null) {
    return contactResponse(request, 429, {
      message: 'Terlalu banyak percobaan kirim. Silakan coba lagi dalam beberapa menit.',
    }, retryAfter);
  }

  const payload = validation.data;
  const analysis = analyzeContactPayload(payload);
  try {
    const delivery = await sendContactNotification(payload, analysis);
    return contactResponse(request, 201, {
      message: delivery.mode === 'log'
        ? 'Simulasi berhasil. Email tidak dikirim dalam mode pengembangan.'
        : 'Pesan terkirim. Rafli akan membalas secepatnya.',
      id: randomUUID(),
      mode: delivery.mode,
      analysis,
    });
  } catch (error) {
    const status = error instanceof ContactTransportUnavailable ? 503 : 502;
    console.error('[contact] delivery failed', { status });
    return contactResponse(request, status, {
      message: 'Pesan belum dapat dikirim melalui server. Silakan hubungi langsung via email.',
    });
  }
}
