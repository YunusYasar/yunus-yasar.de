import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

/**
 * Kontaktformular für Szene 7 (DESIGN.md #5, #7).
 * POST an public/kontakt.php (JSON), Honeypot-Feld "website" gegen Bots.
 * Zustände: idle → sending → success | error.
 */

type Status = 'idle' | 'sending' | 'success' | 'error'

interface FormFields {
  name: string
  email: string
  message: string
  website: string
}

interface KontaktResponse {
  ok: boolean
  error?: string
}

const initialFields: FormFields = { name: '', email: '', message: '', website: '' }

const inputClassName =
  'rounded-lg border border-white/10 bg-ink-2 px-4 py-3 text-cream outline-none transition-colors focus:border-mint'

const labelClassName = 'font-mono text-xs uppercase tracking-[0.15em] text-muted'

export function ContactForm() {
  const [fields, setFields] = useState<FormFields>(initialFields)
  const [status, setStatus] = useState<Status>('idle')

  const handleChange =
    (key: keyof FormFields) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFields((prev) => ({ ...prev, [key]: event.target.value }))
    }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity()
      return
    }

    // Honeypot: Bots füllen dieses (versteckte) Feld aus — Anfrage still verwerfen.
    if (fields.website.trim() !== '') {
      setStatus('success')
      return
    }

    setStatus('sending')

    try {
      const response = await fetch('/kontakt.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      const data = (await response.json()) as KontaktResponse
      setStatus(response.ok && data.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-4 rounded-lg border border-white/10 bg-ink-2 px-8 py-12 text-center">
        <svg
          viewBox="0 0 24 24"
          className="h-10 w-10 text-mint"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" strokeOpacity={0.3} />
          <path d="M7 12.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="font-display text-xl text-cream">Nachricht gesendet. Ich melde mich!</p>
      </div>
    )
  }

  const sending = status === 'sending'

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="kontakt-name" className={labelClassName}>
          Name
        </label>
        <input
          id="kontakt-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={fields.name}
          onChange={handleChange('name')}
          className={inputClassName}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="kontakt-email" className={labelClassName}>
          E-Mail
        </label>
        <input
          id="kontakt-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
          value={fields.email}
          onChange={handleChange('email')}
          className={inputClassName}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="kontakt-message" className={labelClassName}>
          Nachricht
        </label>
        <textarea
          id="kontakt-message"
          name="message"
          required
          rows={5}
          value={fields.message}
          onChange={handleChange('message')}
          className={`resize-none ${inputClassName}`}
        />
      </div>

      {/* Honeypot — für Menschen unsichtbar, Bots füllen es aus (public/kontakt.php prüft dies serverseitig). */}
      <input
        type="text"
        name="website"
        value={fields.website}
        onChange={handleChange('website')}
        tabIndex={-1}
        autoComplete="off"
        style={{ display: 'none' }}
        aria-hidden="true"
      />

      {status === 'error' && (
        <p className="font-mono text-sm text-red-400">
          Das hat nicht geklappt — schreib mir direkt an{' '}
          <a href="mailto:kontakt@yunus-yasar.de" className="underline">
            kontakt@yunus-yasar.de
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        data-cursor="hover"
        className="mt-2 self-start rounded-full bg-mint px-8 py-3 font-mono text-sm uppercase tracking-[0.15em] text-ink transition-opacity disabled:opacity-50"
      >
        {sending ? 'Senden…' : 'Nachricht senden'}
      </button>
    </form>
  )
}

export default ContactForm
