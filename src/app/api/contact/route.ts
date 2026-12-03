import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { analyzeContactPayload, type ContactPayload } from '@/lib/contact-analyzer';
import { sendContactNotification } from '@/lib/contact-mailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function parseRequestBody(request: Request): Promise<Record<string, unknown> | null> {
  const contentType = request.headers.get('content-type') || '';

  try {
    if (contentType.includes('application/json')) {
      const json: unknown = await request.json();
      return typeof json === 'object' && json !== null ? (json as Record<string, unknown>) : null;
    }

    if (
      contentType.includes('multipart/form-data') ||
      contentType.includes('application/x-www-form-urlencoded')
    ) {
      const formData = await request.formData();
      return {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
      };
    }

    const raw = await request.text();
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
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

export async function POST(request: Request) {
  const rawBody = await parseRequestBody(request);
  if (!rawBody) {
    return NextResponse.json(
      { message: 'Payload request tidak valid.' },
      { status: 400 }
    );
  }

  const validation = validateContactPayload(rawBody);
  if (!validation.data) {
    const firstError = Object.values(validation.errors)[0];
    return NextResponse.json(
      {
        message: firstError,
        errors: validation.errors,
      },
      { status: 422 }
    );
  }

  const payload = validation.data;
  const analysis = analyzeContactPayload(payload);

  try {
    const delivery = await sendContactNotification(payload, analysis);
    return NextResponse.json(
      {
        message: 'Pesan terkirim. Rafli akan membalas secepatnya.',
        id: randomUUID(),
        mode: delivery.mode,
        analysis,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Contact delivery failed:', error);
    const isConfigMissing =
      error instanceof Error && error.message.includes('not configured');

    return NextResponse.json(
      {
        message:
          'Pesan belum dapat dikirim melalui server. Silakan hubungi langsung via email.',
      },
      { status: isConfigMissing ? 503 : 502 }
    );
  }
}
