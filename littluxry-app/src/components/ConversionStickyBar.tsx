'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { X } from 'lucide-react'

const DISMISS_KEY = 'littluxry_riviera_bar_dismissed'

export function ConversionStickyBar() {
  const pathname = usePathname() || '/'
  const [hidden, setHidden] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === '1'
    } catch {
      return false
    }
  })

  const show =
    !hidden &&
    (pathname === '/' ||
      pathname.startsWith('/shop') ||
      pathname.includes('designer-bags') ||
      pathname.includes('fringe-hobo') ||
      pathname.includes('riviera') ||
      pathname.includes('rosso-bucket'))

  if (!show) return null

  function dismiss() {
    try {
      sessionStorage.setItem(DISMISS_KEY, '1')
    } catch {
      /* ignore */
    }
    setHidden(true)
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[44] border-t border-[#D4AF37]/35 bg-[#0a0a0a]/95 px-4 py-2.5 backdrop-blur-md md:bottom-0">
      <div className="mx-auto flex max-w-4xl items-center gap-3 text-[13px] text-[#e8e6e1] md:justify-center">
        <p className="flex-1 leading-snug">
          <span className="text-[#D4AF37]">Free shipping</span> on Riviera Tote
          today ·{' '}
          <Link href="/shop/riviera" className="underline">
            $245
          </Link>
        </p>
        <Link
          href="/wishlist?utm_source=sticky&utm_medium=riviera_ship"
          className="shrink-0 rounded-full bg-[#D4AF37] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#1a1408]"
        >
          Claim
        </Link>
        <button
          type="button"
          onClick={dismiss}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-[#b8b0a4]"
          aria-label="Dismiss"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  )
}