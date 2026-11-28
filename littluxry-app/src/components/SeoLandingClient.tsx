'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Footer } from '@/components/Footer'
import type { SeoLandingConfig } from '@/lib/seoLandings'
import { useToast } from '@/lib/toast'

type FormState = {
  name: string
  email: string
  phone: string
  notes: string
  consent: boolean
}

const EMPTY: FormState = {
  name: '',
  email: '',
  phone: '',
  notes: '',
  consent: false,
}

export function SeoLandingClient({ landing }: { landing: SeoLandingConfig }) {
  const { toast } = useToast()
  const router = useRouter()
  const [form, setForm] = useState<FormState>(EMPTY)
  const [submitting, setSubmitting] = useState(false)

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
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          location: 'USA',
          brands: 'Designer bags',
          interests: landing.primaryKeyword,
          productUrl: landing.featuredProductUrl,
          notes:
            form.notes.trim() ||
            `SEO landing: ${landing.slug} · 10% off first request`,
          consent: true,
          source: landing.source,
          utmSource: 'seo',
          utmMedium: 'landing',
          utmCampaign: landing.slug,
        }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) throw new Error(data.error || 'Could not submit')
      const params = new URLSearchParams({
        intent: 'wishlist',
        name: form.name.trim(),
        email: form.email.trim(),
      })
      toast('Submitted — check your inbox')
      router.push(`/wishlist/confirmed?${params.toString()}`)
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Submit failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e8e6e1]">
      <article className="border-b border-white/10 bg-[#0a0a0a]">
        <div
          className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212,175,55,0.18), transparent 55%)',
          }}
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF37]">
            Litt Luxury
          </p>
          <h1 className="serif mt-4 text-4xl tracking-tight text-[#f4f0e6] md:text-5xl">
            {landing.h1}
          </h1>
          <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-[#b8b0a4]">
            {landing.paragraphs.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
          </div>
        </div>
      </article>

      <section className="mx-auto max-w-3xl px-5 py-10 md:px-8">
        <h2 className="text-[11px] uppercase tracking-[0.22em] text-[#8a6d1d]">
          Featured pieces
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {landing.products.map((p) => (
            <li
              key={p.shopPath}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#12100c]"
            >
              {p.image ? (
                <div className="relative aspect-[4/3] bg-[#1a1814]">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
              ) : null}
              <div className="p-4">
                <p className="serif text-lg text-[#e8e6e1]">{p.name}</p>
                <p className="mt-1 text-xl font-medium text-[#D4AF37]">
                  ${p.price}
                </p>
                <p className="mt-2 text-[13px] leading-snug text-[#9a948a]">
                  {p.blurb}
                </p>
                <Link
                  href={p.shopPath}
                  className="mt-3 inline-block text-[12px] uppercase tracking-[0.14em] text-[#D4AF37] underline"
                >
                  View on shop
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-white/10 bg-[#0c0c0a]">
        <div className="mx-auto max-w-md px-5 py-12 md:px-8">
          <h2 className="serif text-2xl text-[#f4f0e6]">Get 10% off</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[#b8b0a4]">
            Join the wishlist with email and phone — we confirm by email and
            route your request to the atelier for{' '}
            <span className="text-[#e8e6e1]">{landing.primaryKeyword}</span>.
          </p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <input
              required
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#14120e] px-4 py-3 text-[15px] outline-none focus:border-[#D4AF37]/50"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#14120e] px-4 py-3 text-[15px] outline-none focus:border-[#D4AF37]/50"
            />
            <input
              required
              type="tel"
              placeholder="Phone (SMS updates)"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#14120e] px-4 py-3 text-[15px] outline-none focus:border-[#D4AF37]/50"
            />
            <textarea
              placeholder="Color or delivery notes (optional)"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={3}
              className="w-full rounded-xl border border-white/15 bg-[#14120e] px-4 py-3 text-[15px] outline-none focus:border-[#D4AF37]/50"
            />
            <label className="flex gap-3 text-[13px] leading-snug text-[#9a948a]">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="mt-1"
              />
              I agree to be contacted about this request and promotional offers
              from Litt Luxury.
            </label>
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#D4AF37] px-4 py-3 text-[13px] font-medium uppercase tracking-[0.16em] text-[#1a1408] disabled:opacity-60"
            >
              {submitting ? 'Sending…' : 'Get 10% off — submit wishlist'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  )
}