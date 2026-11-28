'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState, useEffect } from 'react'
import { Footer } from '@/components/Footer'
import { cn } from '@/lib/cn'
import { useToast } from '@/lib/toast'
import type { LeadIntent } from '@/lib/incomingLeads'

const INTENTS: Array<{
  id: LeadIntent
  title: string
  blurb: string
}> = [
  {
    id: 'order_now',
    title: 'Order now',
    blurb: 'Ready to buy — fast delivery. We’ll attend your request shortly.',
  },
  {
    id: 'chat_order',
    title: 'Chatbot for orders',
    blurb: 'Tell us what you want in chat — we log it for the atelier team.',
  },
  {
    id: 'wishlist',
    title: 'Wishlist',
    blurb: 'Save your interest and we’ll follow up with availability.',
  },
]

type FormState = {
  name: string
  email: string
  phone: string
  location: string
  brands: string
  interests: string
  productUrl: string
  notes: string
  consent: boolean
  utmSource: string
  utmMedium: string
  utmCampaign: string
}

const EMPTY: FormState = {
  name: '',
  email: '',
  phone: '',
  location: 'USA',
  brands: '',
  interests: '',
  productUrl: '',
  notes: '',
  consent: false,
  utmSource: '',
  utmMedium: '',
  utmCampaign: '',
}

export default function WishlistPage() {
  const { toast } = useToast()
  const router = useRouter()
  const [intent, setIntent] = useState<LeadIntent>('order_now')
  const [form, setForm] = useState<FormState>(EMPTY)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState<LeadIntent | null>(null)

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search)
      setForm((f) => ({
        ...f,
        utmSource: q.get('utm_source') || f.utmSource,
        utmMedium: q.get('utm_medium') || f.utmMedium,
        utmCampaign: q.get('utm_campaign') || f.utmCampaign,
        productUrl: q.get('product') || f.productUrl,
      }))
    } catch {
      /* ignore */
    }
  }, [])

  const successCopy = useMemo(() => {
    if (done === 'order_now')
      return 'We’ll attend your order request shortly.'
    if (done === 'chat_order')
      return 'Lead saved — open the chat bubble anytime to continue your order.'
    if (done === 'wishlist') return 'Saved — we’ll follow up.'
    return ''
  }, [done])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      toast('Name, email, and contact number are required')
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
          intent,
          name: form.name,
          email: form.email,
          phone: form.phone,
          location: form.location,
          brands: form.brands,
          interests: form.interests,
          productUrl: form.productUrl,
          notes: form.notes,
          consent: form.consent,
          source: 'wishlist_page',
          utmSource: form.utmSource,
          utmMedium: form.utmMedium,
          utmCampaign: form.utmCampaign,
        }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) throw new Error(data.error || 'Could not submit')
      const submittedName = form.name.trim()
      const submittedEmail = form.email.trim()
      setDone(intent)
      setForm(EMPTY)
      toast('Submitted')
      if (intent === 'chat_order') {
        window.dispatchEvent(new CustomEvent('littluxry:open-chat'))
      }
      const params = new URLSearchParams({
        intent,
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
      <div className="border-b border-white/10 bg-[#D4AF37] px-5 py-2.5 text-center text-[11px] font-semibold tracking-[0.18em] text-black">
        ORDER NOW · CHATBOT · WISHLIST — USA SHIPPING
      </div>

      <main className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-16">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
          Litt Luxury
        </p>
        <h1 className="serif mt-3 text-4xl tracking-tight md:text-5xl">
          Tell us what you want
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#b8b0a4]">
          Ready-to-buy pieces, chatbot orders, or a wishlist — same form,
          three paths. Email and phone required so we can attend your request.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {INTENTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setIntent(item.id)
                setDone(null)
              }}
              className={cn(
                'rounded-2xl border px-4 py-4 text-left transition',
                intent === item.id
                  ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                  : 'border-white/10 bg-white/[0.03] hover:border-white/25',
              )}
            >
              <p className="text-[13px] font-semibold tracking-wide">
                {item.title}
              </p>
              <p className="mt-1.5 text-[12px] leading-snug text-[#9a948a]">
                {item.blurb}
              </p>
            </button>
          ))}
        </div>

        {done ? (
          <div className="mt-8 rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-6">
            <p className="text-[15px] text-[#e8e6e1]">{successCopy}</p>
            <p className="mt-2 text-[13px] text-[#9a948a]">
              Want more pieces? Submit another with extra brands or a product
              link — we attend every contactable request.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setDone(null)}
                className="rounded-full border border-white/20 px-4 py-2 text-[12px] uppercase tracking-wider"
              >
                Submit another
              </button>
              <Link
                href="/shop"
                className="rounded-full bg-[#D4AF37] px-4 py-2 text-[12px] font-semibold uppercase tracking-wider text-black"
              >
                Browse shop
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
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
                Contact number *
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
                Location
                <input
                  value={form.location}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, location: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-[14px] text-[#e8e6e1] outline-none focus:border-[#D4AF37]/60"
                />
              </label>
            </div>

            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#9a948a]">
              Brands
              <input
                value={form.brands}
                onChange={(e) =>
                  setForm((f) => ({ ...f, brands: e.target.value }))
                }
                placeholder="Chanel, Hermès, Gucci…"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-[14px] text-[#e8e6e1] outline-none focus:border-[#D4AF37]/60"
              />
            </label>

            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#9a948a]">
              Interests
              <input
                value={form.interests}
                onChange={(e) =>
                  setForm((f) => ({ ...f, interests: e.target.value }))
                }
                placeholder="Kelly bag, fringe hobo…"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-[14px] text-[#e8e6e1] outline-none focus:border-[#D4AF37]/60"
              />
            </label>

            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#9a948a]">
              Product URL
              <input
                type="url"
                value={form.productUrl}
                onChange={(e) =>
                  setForm((f) => ({ ...f, productUrl: e.target.value }))
                }
                placeholder="https://litt-luxury.com/shop/…"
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
                this request.
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-[#D4AF37] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-black disabled:opacity-60"
            >
              {submitting
                ? 'Sending…'
                : intent === 'order_now'
                  ? 'Submit order request'
                  : intent === 'chat_order'
                    ? 'Log chatbot order'
                    : 'Save to wishlist'}
            </button>
          </form>
        )}
      </main>

      <Footer />
    </div>
  )
}
