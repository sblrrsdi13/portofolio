'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Send } from 'lucide-react';
import { contactConfig as english } from '@/config/contact';

const EMAILJS_SERVICE_ID = 'service_pf2vsho'; // ← ganti
const EMAILJS_TEMPLATE_ID = 'template_91xjlzb'; // ← ganti
const EMAILJS_PUBLIC_KEY = 'WyH3ERtlwvpJ6rAqe'; // ← ganti

export function Contact({ id }: { id: boolean }) {
  const contactConfig = id
    ? {
        ...english,
        sectionLabel: 'Kontak',
        title: 'Mari bekerja sama!',
        description:
          'Saya terbuka untuk proyek lepas dan pekerjaan penuh waktu.',
        illustrationAlt: 'Ilustrasi Nestleee di meja kerja',
        form: {
          nameLabel: 'Nama',
          namePlaceholder: 'Nama Anda',
          emailLabel: 'Alamat email',
          emailPlaceholder: 'nama@contoh.com',
          messageLabel: 'Pesan',
          messagePlaceholder: 'Tulis pesan Anda',
          submitLabel: 'Kirim Pesan',
        },
      }
    : english;
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;

    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        EMAILJS_PUBLIC_KEY,
      );
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="entry">
      <div className="postcard">
        <div>
          <h2>{contactConfig.sectionLabel}</h2>
          <h3>{contactConfig.title}</h3>
          <p>{contactConfig.description}</p>
          <a href={'mailto:' + contactConfig.email}>{contactConfig.email}</a>
          <Image
            src="/assets/contact-illustration.webp"
            alt={contactConfig.illustrationAlt}
            width={360}
            height={270}
            unoptimized
          />
        </div>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">{contactConfig.form.nameLabel}</label>
            <input
              id="name"
              autoComplete="name"
              name="name"
              type="text"
              required
              placeholder={contactConfig.form.namePlaceholder}
            />
          </div>
          <div>
            <label htmlFor="email">{contactConfig.form.emailLabel}</label>
            <input
              id="email"
              autoComplete="email"
              name="email"
              type="email"
              required
              placeholder={contactConfig.form.emailPlaceholder}
            />
          </div>
          <div>
            <label htmlFor="message">{contactConfig.form.messageLabel}</label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder={contactConfig.form.messagePlaceholder}
            />
          </div>

          {status === 'success' && (
            <p role="status">
              {id ? 'Pesan berhasil dikirim!' : 'Message sent successfully!'}
            </p>
          )}
          {status === 'error' && (
            <p role="alert">
              {id
                ? 'Pesan gagal dikirim. Silakan coba lagi.'
                : 'Failed to send. Please try again.'}
            </p>
          )}

          <button
            className="press"
            type="submit"
            disabled={status === 'loading'}
          >
            <span>
              {status === 'loading'
                ? id
                  ? 'Mengirim...'
                  : 'Sending...'
                : contactConfig.form.submitLabel}
            </span>
            <Send aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
