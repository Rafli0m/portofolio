'use client';

import { useState, type FormEvent } from 'react';
import { SITE_CONFIG } from '@/data/portfolio';

type StatusTone = 'neutral' | 'success' | 'error';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusTone, setStatusTone] = useState<StatusTone>('neutral');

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

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as { message?: string } | null;

      if (!response.ok) {
        setStatusTone('error');
        setStatusMessage(
          data?.message ||
            `Message could not be sent. Please email me directly at ${SITE_CONFIG.email}.`
        );
        return;
      }

      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setStatusTone('success');
      setStatusMessage(data?.message || 'Message saved. I will reply as soon as possible.');
    } catch {
      setStatusTone('error');
      setStatusMessage(
        `Message could not be sent. Please email me directly at ${SITE_CONFIG.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const statusClass =
    statusTone === 'success'
      ? 'form-status is-success'
      : statusTone === 'error'
        ? 'form-status is-error'
        : 'form-status';

  return (
    <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-eyebrow">
        <span className="contact-form-dot" aria-hidden="true" />
        <span>DIRECT MESSAGE · INQUIRY CONSOLE</span>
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
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <label htmlFor="name">Your Name</label>
        <div className="form-line" />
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
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <label htmlFor="email">Email Address</label>
        <div className="form-line" />
      </div>

      <div className="form-group">
        <input
          type="text"
          id="subject"
          name="subject"
          placeholder=" "
          maxLength={160}
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
        />
        <label htmlFor="subject">Subject</label>
        <div className="form-line" />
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
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        <label htmlFor="message">Your Message</label>
        <div className="form-line" />
      </div>

      <p className={statusClass} id="form-status" role="status" aria-live="polite">
        {statusMessage}
      </p>

      <button type="submit" className="btn-submit" id="submit-btn" disabled={isSubmitting}>
        <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
        <span className="material-symbols-outlined">send</span>
      </button>
    </form>
  );
}
