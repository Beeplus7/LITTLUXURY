'use client'

import { usePathname } from 'next/navigation'
import { MessageCircle } from 'lucide-react'

const HIDDEN_PREFIXES = ['/dashboard', '/admin', '/signin', '/signup', '/auth', '/checkout']

function phoneDigits(): string {
  const raw =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    process.env.NEXT_PUBLIC_SHOP_WHATSAPP ||
    '4477631156555'
  return raw.replace(/\D/g, '')
}

export function WhatsAppConcierge() {
  const pathname = usePathname() || '/'
  if (HIDDEN_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return null
  }

  const number = phoneDigits()
  const text = encodeURIComponent(
    'Hi Litt Luxury — I’d like help with the atelier (Fringe Hobo / Riviera / wishlist).',
  )
  const href = `https://wa.me/${number}?text=${text}`

  return (
  <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        try {
          window.dispatchEvent(new CustomEvent('littluxry:open-chat'))
        } catch {
          /* ignore */
        }
      }}
      className="fixed bottom-20 right-4 z-[43] flex items-center gap-2 rounded-full border border-[#25D366]/50 bg-[#0a0a0a]/95 px-4 py-2.5 text-[13px] text-[#e8e6e1] shadow-lg backdrop-blur-md md:bottom-6"
      aria-label="WhatsApp atelier concierge"
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25D366] text-[#0a0a0a]">
        <MessageCircle size={18} />
      </span>
      <span className="hidden sm:inline">WhatsApp atelier</span>
    </a>
  )
}