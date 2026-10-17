import { useState } from 'react'
import Reveal from './Reveal'

const FORM_ENDPOINT = import.meta.env.VITE_WAITLIST_FORM_ENDPOINT

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email) return

    if (!FORM_ENDPOINT) {
      setStatus('success')
      return
    }

    setStatus('loading')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="bg-sage-soft/20 px-6 py-24 md:px-10" id="waitlist">
      <Reveal className="mx-auto max-w-xl text-center">
        <span className="section-label">הצטרפו אלינו</span>
        <h2 className="mt-4 text-3xl font-bold text-emerald-deep md:text-4xl">
          היו הראשונים לדעת
        </h2>
        <p className="mt-4 text-lg text-charcoal/70">
          עדכונים על הקורסים, הקהילה, והמגדל — ישר לתיבה שלכם.
        </p>

        {status === 'success' ? (
          <div className="glass-card mt-8 rounded-2xl p-6 text-emerald-deep">
            <p className="text-lg font-bold">תודה שהצטרפתם! 🌱</p>
            <p className="mt-1 text-sm text-charcoal/70">נעדכן אתכם ברגע שיהיה מה לחלוק.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="האימייל שלכם"
              dir="ltr"
              className="w-full flex-1 rounded-full border border-emerald-deep/20 bg-white px-6 py-3.5 text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-mint-electric"
            />
            <button type="submit" disabled={status === 'loading'} className="btn-primary sm:w-auto">
              {status === 'loading' ? 'שולח...' : 'הצטרפו לרשימה'}
            </button>
          </form>
        )}

        {status === 'error' && (
          <p className="mt-3 text-sm text-red-600">משהו השתבש, נסו שוב בעוד רגע.</p>
        )}
      </Reveal>
    </section>
  )
}
