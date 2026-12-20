'use client';

import { useState, type FormEvent } from 'react';
import { SITE_CONFIG } from '@/data/portfolio';

type StatusTone = 'neutral' | 'success' | 'error';
type ContactField = 'name' | 'email' | 'subject' | 'message';
type FieldErrors = Partial<Record<ContactField, string>>;
const contactFields: ContactField[] = ['name', 'email', 'subject', 'message'];
const fallback = `Pesan belum dapat dikirim. Hubungi saya di ${SITE_CONFIG.email}.`;

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusTone, setStatusTone] = useState<StatusTone>('neutral');
  const [errors, setErrors] = useState<FieldErrors>({});

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setIsSubmitting(true);
    setStatusMessage('');
    setStatusTone('neutral');
    setErrors({});
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30_000);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        message?: string;
        errors?: FieldErrors;
      } | null;

      if (!response.ok) {
        setStatusTone('error');
        setStatusMessage(data?.message || fallback);
        if (response.status === 422 && data?.errors) {
          setErrors(data.errors);
          const firstField = contactFields.find((field) => data.errors?.[field]);
          if (firstField) {
            const control = form.elements.namedItem(firstField);
            if (control instanceof HTMLElement) control.focus();
          }
        }
        return;
      }

      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setStatusTone('success');
      setStatusMessage(data?.message || 'Pesan terkirim.');
    } catch {
      setStatusTone('error');
      setStatusMessage(fallback);
    } finally {
      window.clearTimeout(timeout);
      setIsSubmitting(false);
    }
  };

  const statusClass =
    statusTone === 'success'
      ? 'form-status is-success'
      : statusTone === 'error'
        ? 'form-status is-error'
        : 'form-status';

  const fieldError = (field: ContactField) => errors[field] && (
    <p className="form-field-error" id={`error-${field}`}>{errors[field]}</p>
  );

  const errorProps = (field: ContactField) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `error-${field}` : undefined,
  });

  return (
    <form className="contact-form" id="contact-form" action="/api/contact" method="post" onSubmit={handleSubmit}>
      <div className="contact-form-eyebrow">
        <span className="contact-form-dot" aria-hidden="true" />
        <span>PESAN LANGSUNG</span>
      </div>
      <div className="form-group">
        <input
          type="text"
          id="name"
          name="name"
          placeholder=" "
          autoComplete="name"
          maxLength={120}
          required
          readOnly={isSubmitting}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setErrors((current) => ({ ...current, name: undefined }));
          }}
          {...errorProps('name')}
        />
        <label htmlFor="name">Nama</label>
        <div className="form-line" />
        {fieldError('name')}
      </div>

      <div className="form-group">
        <input
          type="email"
          id="email"
          name="email"
          placeholder=" "
          autoComplete="email"
          maxLength={180}
          required
          readOnly={isSubmitting}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setErrors((current) => ({ ...current, email: undefined }));
          }}
          {...errorProps('email')}
        />
        <label htmlFor="email">Alamat email</label>
        <div className="form-line" />
        {fieldError('email')}
      </div>

      <div className="form-group">
        <input
          type="text"
          id="subject"
          name="subject"
          placeholder=" "
          maxLength={160}
          readOnly={isSubmitting}
          value={subject}
          onChange={(event) => {
            setSubject(event.target.value);
            setErrors((current) => ({ ...current, subject: undefined }));
          }}
          {...errorProps('subject')}
        />
        <label htmlFor="subject">Subjek (opsional)</label>
        <div className="form-line" />
        {fieldError('subject')}
      </div>

      <div className="form-group">
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder=" "
          minLength={10}
          maxLength={3000}
          required
          readOnly={isSubmitting}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setErrors((current) => ({ ...current, message: undefined }));
          }}
          {...errorProps('message')}
        />
        <label htmlFor="message">Pesan</label>
        <div className="form-line" />
        {fieldError('message')}
      </div>

      <p className={statusClass} id="form-status" role="status" aria-live="polite">
        {statusMessage}
      </p>

      <button type="submit" className="btn-submit" id="submit-btn" disabled={isSubmitting}>
        <span>{isSubmitting ? 'Mengirim…' : 'Kirim pesan'}</span>
        <span className="material-symbols-outlined" aria-hidden="true">send</span>
      </button>
    </form>
  );
}
