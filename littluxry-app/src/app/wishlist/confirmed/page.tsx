'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useMemo } from 'react'
import { Footer } from '@/components/Footer'

function ConfirmedInner() {
  const q = useSearchParams()
  const intent = q.get('intent') || 'wishlist'
  const name = q.get('name') || ''
  const email = q.get('email') || ''

  const title = useMemo(() => {
    if (intent === 'order_now') return 'Order request received'
    if (intent === 'chat_order') return 'Chat order logged'
    if (intent === 'drop') return 'You’re on the drop list'
    return 'Wishlist saved'
  }, [intent])

  const blurb = useMemo(() => {
    if (intent === 'order_now') {
      return 'We’ve logged your order request. Check your inbox for a confirmation from Litt Luxury — the atelier will attend shortly.'
    }
    if (intent === 'chat_order') {
      return 'Your chatbot order is with the team. A confirmation email is on the way; open chat anytime to continue.'
    }
    if (intent === 'drop') {
      return 'You’re on the next-drop waitlist. We’ll email and text when matching pieces land.'
    }
    return 'Your wishlist is submitted. Watch your inbox for confirmation — we’ll follow up on availability.'
  }, [intent])

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e8e6e1]">
      <div
        className="border-b border-white/10"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(212,175,55,0.2), transparent 55%), #0a0a0a',
        }}
      >
        <main className="mx-auto max-w-xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF37]">
            Litt Luxury
          </p>
          <p className="mt-4 text-[12px] uppercase tracking-[0.18em] text-[#8a6d1d]">
            Submitted
          </p>
          <h1 className="serif mt-3 text-4xl tracking-tight md:text-5xl">
            {title}
          </h1>
          {name ? (
            <p className="mt-3 text-[15px] text-[#e8e6e1]">
              Thank you{name ? `, ${name.split(/\s+/)[0]}` : ''}.
            </p>
          ) : null}
          <p className="mt-4 text-[15px] leading-relaxed text-[#b8b0a4]">
            {blurb}
          </p>
          {email ? (
            <p className="mt-3 text-[13px] text-[#9a948a]">
              Confirmation sent to{' '}
              <span className="text-[#e8e6e1]">{email}</span>
              {' '}(check spam if you don’t see it in a minute).
            </p>
          ) : null}

          <div className="mt-8 rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/08 px-5 py-5">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#D4AF37]">
              What happens next
            </p>
            <ul className="mt-3 space-y-2 text-[14px] leading-snug text-[#e8e6e1]">
              <li>1. Confirmation email from orders@litt-luxury.com</li>
              <li>2. Atelier follow-up on your request</li>
              <li>3. Browse or chat anytime while you wait</li>
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-full bg-[#D4AF37] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-black"
            >
              Browse shop
            </Link>
            <Link
              href="/wishlist"
              className="rounded-full border border-white/20 px-5 py-3 text-[12px] uppercase tracking-[0.14em] text-[#b8b0a4]"
            >
              Submit another
            </Link>
            <Link
              href="/drop"
              className="rounded-full border border-white/20 px-5 py-3 text-[12px] uppercase tracking-[0.14em] text-[#b8b0a4]"
            >
              Drop waitlist
            </Link>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default function WishlistConfirmedPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center bg-[#0a0a0a] text-[#b8b0a4]">
          Loading…
        </div>
      }
    >
      <ConfirmedInner />
    </Suspense>
  )
}
