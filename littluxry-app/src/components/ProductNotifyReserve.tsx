'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useToast } from '@/lib/toast'
import { cn } from '@/lib/cn'

type Props = {
  productId: string
  productName: string
  brands?: string
  className?: string
}

/** Inline Notify / Reserve on PDP — posts contactable lead to Incoming Leads → GTM. */
export function ProductNotifyReserve({
  productId,
  productName,
  brands = '',
  className,
}: Props) {
  const { toast } = useToast()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<'notify' | 'reserve'>('notify')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const productUrl = `https://litt-luxury.com/shop/${productId}`
  const wishlistHref = `/wishlist?product=${encodeURIComponent(
    productUrl,
  )}&utm_source=pdp&utm_medium=notify_reserve`

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !phone.trim()) {
      toast('Name, email, and phone are required')
      return
    }
    if (!consent) {
      toast('Please confirm consent to continue')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/incoming-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          intent: mode === 'reserve' ? 'order_now' : 'wishlist',
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          location: 'USA',
          brands: brands || productName,
          interests: `${mode === 'reserve' ? 'Reserve' : 'Notify'} · ${productName}`,
          productUrl,
          notes: `PDP ${mode} · ${productId}`,
          consent: true,
          source: 'pdp_notify_reserve',
          utmSource: 'pdp',
          utmMedium: mode === 'reserve' ? 'reserve' : 'notify',
        }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) throw new Error(data.error || 'Could not submit')
      setDone(true)
      toast(mode === 'reserve' ? 'Reserve request saved' : 'We’ll notify you')
      const params = new URLSearchParams({
        intent: mode === 'reserve' ? 'order_now' : 'wishlist',
        name: name.trim(),
        email: email.trim(),
      })
      router.push(`/wishlist/confirmed?${params.toString()}`)
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Submit failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className={cn(
        'rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/08 px-4 py-3.5',
        className,
      )}
    >
      <p className="text-[11px] uppercase tracking-[0.16em] text-[#D4AF37]">
        Notify / Reserve
      </p>
      <p className="mt-1 text-[13px] leading-snug text-[#e8e6e1]">
        Leave email + phone for this piece — we alert you or hold a reserve chat.
      </p>

      {!open && !done ? (
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setMode('notify')
              setOpen(true)
            }}
            className="rounded-full bg-[#D4AF37] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black"
          >
            Notify me
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('reserve')
              setOpen(true)
            }}
            className="rounded-full border border-[#D4AF37]/50 px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-[#D4AF37]"
          >
            Reserve
          </button>
          <Link
            href={wishlistHref}
            className="rounded-full border border-white/15 px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-[#b8b0a4]"
          >
            Full form
          </Link>
        </div>
      ) : null}

      {done ? (
        <p className="mt-3 text-[13px] text-[#e8e6e1]">
          Saved — the atelier will follow up on this piece.
        </p>
      ) : null}

      {open && !done ? (
        <form onSubmit={onSubmit} className="mt-3 space-y-2">
          <div className="flex gap-2 text-[11px] uppercase tracking-[0.12em]">
            <button
              type="button"
              onClick={() => setMode('notify')}
              className={cn(
                'rounded-full px-3 py-1.5',
                mode === 'notify'
                  ? 'bg-[#D4AF37] text-black'
                  : 'border border-white/15 text-[#b8b0a4]',
              )}
            >
              Notify
            </button>
            <button
              type="button"
              onClick={() => setMode('reserve')}
              className={cn(
                'rounded-full px-3 py-1.5',
                mode === 'reserve'
                  ? 'bg-[#D4AF37] text-black'
                  : 'border border-white/15 text-[#b8b0a4]',
              )}
            >
              Reserve
            </button>
          </div>
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-[13px] text-[#e8e6e1] placeholder:text-[#6f6a62] outline-none focus:border-[#D4AF37]/60"
          />
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-[13px] text-[#e8e6e1] placeholder:text-[#6f6a62] outline-none focus:border-[#D4AF37]/60"
          />
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-[13px] text-[#e8e6e1] placeholder:text-[#6f6a62] outline-none focus:border-[#D4AF37]/60"
          />
          <label className="flex items-start gap-2 text-[11px] leading-snug text-[#9a948a]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5"
            />
            Contact me about this piece (email / phone).
          </label>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-[#D4AF37] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-black disabled:opacity-60"
            >
              {submitting
                ? 'Saving…'
                : mode === 'reserve'
                  ? 'Request reserve'
                  : 'Notify me'}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-white/15 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-[#b8b0a4]"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : null}
    </div>
  )
}
