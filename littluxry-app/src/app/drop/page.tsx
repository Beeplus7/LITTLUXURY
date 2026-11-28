'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState, useEffect } from 'react'
import { Footer } from '@/components/Footer'
import { useToast } from '@/lib/toast'

type FormState = {
  name: string
  email: string
  phone: string
  brands: string
  notes: string
  consent: boolean
}

const EMPTY: FormState = {
  name: '',
  email: '',
  phone: '',
  brands: '',
  notes: '',
  consent: false,
}

const DROP_FOCUS = [
  'Chanel leather',
  'Hermès Kelly / Birkin interest',
  'Quiet luxury totes',
  'Evening clutch',
]

export default function DropWaitlistPage() {
  const { toast } = useToast()
  const router = useRouter()
  const [form, setForm] = useState<FormState>(EMPTY)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [utm, setUtm] = useState({ source: 'drop', medium: 'waitlist' })

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search)
      setUtm({
        source: q.get('utm_source') || 'drop',
        medium: q.get('utm_medium') || 'waitlist',
      })
      const brand = q.get('brand') || ''
      if (brand) setForm((f) => ({ ...f, brands: brand }))
    } catch {
      /* ignore */
    }
  }, [])

  const headline = useMemo(
    () => 'Next drop waitlist',
    [],
  )

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      toast('Name, email, and phone are required')
      return
    }
    if (!form.consent) {
      toast('Please confirm consent to continue')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/incoming-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          intent: 'wishlist',
          name: form.name,
          email: form.email,
          phone: form.phone,
          location: 'USA',
          brands: form.brands || 'Designer bags',
          interests: 'Next drop waitlist',
          notes: form.notes || 'Drop waitlist signup',
          consent: true,
          source: 'drop_waitlist',
          utmSource: utm.source,
          utmMedium: utm.medium,
          utmCampaign: 'next_drop',
        }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) throw new Error(data.error || 'Could not join waitlist')
      const submittedName = form.name.trim()
      const submittedEmail = form.email.trim()
      setDone(true)
      setForm(EMPTY)
      toast('You’re on the drop list')
      const params = new URLSearchParams({
        intent: 'drop',
        name: submittedName,
        email: submittedEmail,
      })
      router.push(`/wishlist/confirmed?${params.toString()}`)
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Submit failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e8e6e1]">
      <div
        className="relative overflow-hidden border-b border-white/10"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(212,175,55,0.22), transparent 55%), linear-gradient(180deg, #12100c 0%, #0a0a0a 70%)',
        }}
      >
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF37]">
            Litt Luxury
          </p>
          <h1 className="serif mt-4 text-4xl tracking-tight md:text-6xl">
            {headline}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#b8b0a4]">
            Be first when the next designer pieces land. Email + phone required —
            we only message the drop, not a blast list of strangers.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {DROP_FOCUS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() =>
                  setForm((f) => ({
                    ...f,
                    brands: f.brands ? `${f.brands}, ${tag}` : tag,
                  }))
                }
                className="rounded-full border border-white/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] text-[#b8b0a4] transition hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-xl px-5 py-12 md:px-8">
        {done ? (
          <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-6">
            <p className="text-[15px] text-[#e8e6e1]">
              You’re on the list — we’ll email and text when the drop is live.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="rounded-full bg-[#D4AF37] px-4 py-2 text-[12px] font-semibold uppercase tracking-wider text-black"
              >
                Browse shop now
              </Link>
              <button
                type="button"
                onClick={() => setDone(false)}
                className="rounded-full border border-white/20 px-4 py-2 text-[12px] uppercase tracking-wider"
              >
                Add another
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7"
          >
            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#9a948a]">
              Name *
              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-[14px] text-[#e8e6e1] outline-none focus:border-[#D4AF37]/60"
              />
            </label>
            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#9a948a]">
              Email *
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-[14px] text-[#e8e6e1] outline-none focus:border-[#D4AF37]/60"
              />
            </label>
            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#9a948a]">
              Phone *
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
                placeholder="+1 …"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-[14px] text-[#e8e6e1] outline-none focus:border-[#D4AF37]/60"
              />
            </label>
            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#9a948a]">
              Brands / styles you want
              <input
                value={form.brands}
                onChange={(e) =>
                  setForm((f) => ({ ...f, brands: e.target.value }))
                }
                placeholder="Chanel, Kelly, quiet luxury tote…"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-[14px] text-[#e8e6e1] outline-none focus:border-[#D4AF37]/60"
              />
            </label>
            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#9a948a]">
              Notes
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) =>
                  setForm((f) => ({ ...f, notes: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-[14px] text-[#e8e6e1] outline-none focus:border-[#D4AF37]/60"
              />
            </label>
            <label className="flex items-start gap-3 text-[13px] text-[#b8b0a4]">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) =>
                  setForm((f) => ({ ...f, consent: e.target.checked }))
                }
                className="mt-1"
              />
              <span>
                I consent to Litt Luxury contacting me by email and phone about
                drop alerts and matching pieces.
              </span>
            </label>
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-[#D4AF37] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-black disabled:opacity-60"
            >
              {submitting ? 'Joining…' : 'Join the drop list'}
            </button>
          </form>
        )}

        <p className="mt-8 text-center text-[12px] text-[#6f6a62]">
          Prefer a specific bag now?{' '}
          <Link href="/wishlist" className="text-[#D4AF37] underline">
            Order / wishlist
          </Link>{' '}
          ·{' '}
          <Link href="/shop" className="text-[#D4AF37] underline">
            Shop
          </Link>
        </p>
      </main>
      <Footer />
    </div>
  )
}
