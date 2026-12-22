import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, LoaderCircle } from 'lucide-react'
import { CtaButton } from '../ui/CtaButton.jsx'

const budgets = ['Under ₹1L', '₹1L – 5L', '₹5L – 15L', '₹15L+']
const interests = ['Technical Development', 'Digital Marketing', 'Both']

const messages = {
  name: 'Please enter your name.',
  email: 'Please enter a valid email, like jane@company.com.',
  message: 'Please tell us a little about your project.',
}

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [errors, setErrors] = useState({})
  const [failed, setFailed] = useState(false)
  const formRef = useRef(null)
  const dirty = useRef(false)
  const [budget, setBudget] = useState(budgets[1])
  const [interest, setInterest] = useState(interests[2])

  // Ask before closing the tab with a half-written message.
  useEffect(() => {
    const warn = (e) => {
      if (dirty.current) e.preventDefault()
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [])

  const showErrors = (fields) => {
    setErrors(Object.fromEntries(fields.map((f) => [f, messages[f]])))
    formRef.current?.elements[fields[0]]?.focus()
  }

  const handleChange = (e) => {
    dirty.current = true
    const { name } = e.target
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (sending) return
    setFailed(false)

    const data = new FormData(e.currentTarget)
    for (const [key, value] of [...data]) data.set(key, value.trim())
    data.set('interest', interest)
    data.set('budget', budget)

    const invalid = Object.keys(messages).filter((f) =>
      f === 'email' ? !isEmail(data.get(f)) : !data.get(f),
    )
    if (invalid.length) return showErrors(invalid)

    setErrors({})
    setSending(true)
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}contact.php`, { method: 'POST', body: data })
      const result = await res.json()
      if (result.ok === true) {
        dirty.current = false
        setSubmitted(true)
      } else if (result.fields?.length) {
        showErrors(result.fields)
      } else {
        setFailed(true)
      }
    } catch {
      setFailed(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="relative border-t border-line pt-12 lg:border-t-0 lg:border-l lg:pl-16 lg:pt-0">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-[420px] flex-col items-start justify-center"
          >
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-brand text-brand"
            >
              <CheckCircle2 size={26} />
            </motion.span>
            <h2 className="font-display mt-8 text-3xl font-medium text-bone sm:text-4xl">
              Message received.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mute">
              Thanks for reaching out. One of us will personally get back to you within
              24 hours.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              data-cursor-hover
              className="mt-8 text-sm font-semibold text-brand underline-offset-4 hover:underline"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            ref={formRef}
            onSubmit={handleSubmit}
            onChange={handleChange}
            noValidate
            className="space-y-10"
          >
            <div>
              <h2 className="font-display text-3xl font-medium text-bone sm:text-4xl">
                Tell us about your business
              </h2>
              <p className="mt-3 text-sm text-mute">
                The more you tell us, the less time we waste on the first call.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <Field label="Full Name" name="name" placeholder="Jane Doe…" autoComplete="name" error={errors.name} required />
              <Field label="Business Email" name="email" type="email" placeholder="jane@company.com…" autoComplete="email" spellCheck={false} error={errors.email} required />
              <Field label="Phone" name="phone" type="tel" placeholder="+91 00000 00000…" autoComplete="tel" />
              <Field label="Company" name="company" placeholder="Company name…" autoComplete="organization" />
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <SelectPills label="I’m interested in" options={interests} value={interest} onChange={setInterest} />
              <SelectPills label="Estimated budget" options={budgets} value={budget} onChange={setBudget} />
            </div>

            <div>
              <label htmlFor="message" className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-mute">
                Project details
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                maxLength={5000}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) formRef.current?.requestSubmit()
                }}
                placeholder="What are you looking to build or grow?"
                className="w-full resize-none border-b border-line bg-transparent py-3 text-base text-bone placeholder:text-mute outline-none transition-colors focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:text-sm"
              />
              <FieldError id="message-error">{errors.message}</FieldError>
            </div>

            {/* Spam trap: hidden from people, filled in by bots. */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Leave this empty</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div>
              <CtaButton
                type="submit"
                disabled={sending}
                aria-busy={sending}
                icon={sending ? Spinner : undefined}
                className="hover:shadow-[0_0_45px_-8px_var(--color-brand)] disabled:cursor-wait disabled:opacity-70"
              >
                Send Message
              </CtaButton>
              <p role="alert" className="mt-5 max-w-md text-sm leading-relaxed text-red-300 empty:hidden">
                {failed && (
                  <>
                    Your message wasn’t sent. Please try again, or email us at{' '}
                    <a href="mailto:ceo@offoratech.com" className="font-semibold text-bone underline underline-offset-4">
                      ceo@offoratech.com
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function Spinner(props) {
  return <LoaderCircle {...props} className={`${props.className ?? ''} animate-spin`} />
}

function FieldError({ id, children }) {
  return (
    <p id={id} aria-live="polite" className="mt-2 text-sm text-red-300 empty:hidden">
      {children}
    </p>
  )
}

function Field({ label, name, type = 'text', error, ...props }) {
  return (
    <div>
      <label htmlFor={name} className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-mute">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        maxLength={150}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...props}
        className="w-full border-b border-line bg-transparent py-3 text-base text-bone placeholder:text-mute outline-none transition-colors focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:text-sm"
      />
      <FieldError id={`${name}-error`}>{error}</FieldError>
    </div>
  )
}

function SelectPills({ label, options, value, onChange }) {
  return (
    <div>
      <p className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-mute">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            data-cursor-hover
            onClick={() => onChange(option)}
            className={`rounded-full border px-4 py-2.5 text-xs font-medium transition-colors active:scale-95 ${
              value === option
                ? 'border-brand text-brand'
                : 'border-line text-mute hover:text-bone'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}
