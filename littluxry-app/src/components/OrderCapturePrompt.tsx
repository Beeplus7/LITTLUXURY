'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/cn'
import { useToast } from '@/lib/toast'

const SHOW_AFTER_MS = 18 * 1000
const COOLDOWN_MS = 2 * 60 * 60 * 1000
const LAST_SHOWN_KEY = 'littluxry_order_capture_shown_at'
const SUBMITTED_KEY = 'littluxry_order_capture_submitted'

function markShown() {
  try {
    localStorage.setItem(LAST_SHOWN_KEY, String(Date.now()))
  } catch {
    /* ignore */
  }
}

function withinCooldown(): boolean {
  try {
    if (localStorage.getItem(SUBMITTED_KEY) === '1') return true
    const last = Number(localStorage.getItem(LAST_SHOWN_KEY) || 0)
    return Date.now() - last < COOLDOWN_MS
  } catch {
    return false
  }
}

/** Soft prompt after browsing shop/PDP — captures email+phone inline for GTM. */
export function OrderCapturePrompt() {
  const pathname = usePathname()
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<'browse' | 'exit'>('browse')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const armedExit = useRef(false)

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current)

    const onCapturePath =
      pathname === '/shop' ||
      pathname.startsWith('/shop/') ||
      pathname === '/'
    const blocked =
      pathname.startsWith('/wishlist') ||
      pathname.startsWith('/drop') ||
      pathname.startsWith('/checkout') ||
      pathname.startsWith('/dashboard') ||
      pathname.startsWith('/signin') ||
      pathname.startsWith('/signup') ||
      pathname.startsWith('/cart')

    if (!onCapturePath || blocked) {
      setOpen(false)
      armedExit.current = false
      return
    }

    armedExit.current = true

    timer.current = setTimeout(() => {
      if (withinCooldown()) return
      markShown()
      setMode('browse')
      setOpen(true)
    }, SHOW_AFTER_MS)

    const onExitIntent = (e: MouseEvent) => {
      if (!armedExit.current) return
      if (e.clientY > 12) return
      if (withinCooldown()) return
      markShown()
      setMode('exit')
      setOpen(true)
    }

    document.addEventListener('mouseout', onExitIntent)

    return () => {
      if (timer.current) clearTimeout(timer.current)
      document.removeEventListener('mouseout', onExitIntent)
    }
  }, [pathname])

  if (!open) return null

  const productHint =
    pathname.startsWith('/shop/') && pathname !== '/shop'
      ? pathname
      : '/shop'
  const productUrl = `https://litt-luxury.com${productHint}`
  const wishlistHref = `/wishlist?utm_source=shop&utm_medium=${
    mode === 'exit' ? 'exit_intent' : 'capture_prompt'
  }&product=${encodeURIComponent(productUrl)}`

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
          intent: 'wishlist',
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          location: 'USA',
          interests:
            mode === 'exit'
              ? '10% off Fringe Muse Hobo — exit intent'
              : 'Shop capture prompt',
          productUrl:
            mode === 'exit'
              ? 'https://litt-luxury.com/shop/fringe-black'
              : productUrl,
          notes: mode === 'exit' ? 'BOT4 exit popup — 10% Fringe Muse' : undefined,
          consent: true,
          source: 'order_capture_prompt',
          utmSource: 'shop',
          utmMedium: mode === 'exit' ? 'exit_intent_inline' : 'capture_prompt_inline',
        }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) throw new Error(data.error || 'Could not submit')
      try {
        localStorage.setItem(SUBMITTED_KEY, '1')
      } catch {
        /* ignore */
      }
      setDone(true)
      toast('Saved — we’ll follow up')
      const params = new URLSearchParams({
        intent: 'wishlist',
        name: name.trim(),
        email: email.trim(),
      })
      setTimeout(() => {
        setOpen(false)
        router.push(`/wishlist/confirmed?${params.toString()}`)
      }, 600)
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Submit failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className={cn(
        'fixed bottom-24 left-4 right-4 z-[45] mx-auto max-w-md rounded-2xl border border-[#D4AF37]/40 bg-[#0a0a0a]/95 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl md:bottom-8 md:left-auto md:right-8',
      )}
      role="dialog"
      aria-label={mode === 'exit' ? 'Want this in Emerald?' : 'Ready to order'}
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-white/10 text-[#b8b0a4]"
        aria-label="Dismiss"
      >
        <X size={14} />
      </button>
      <p className="pr-8 text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">
        {done
          ? 'Request received'
          : mode === 'exit'
            ? 'Wait — 10% off Fringe Muse Hobo'
            : 'Ready to order?'}
      </p>
      {done ? (
        <p className="mt-1.5 text-[14px] leading-snug text-[#e8e6e1]">
          Thanks — the atelier will attend with email and phone on file.
        </p>
      ) : (
        <>
          <p className="mt-1.5 text-[14px] leading-snug text-[#e8e6e1]">
            {mode === 'exit'
              ? 'Get 10% off the Fringe Muse Hobo — leave email + phone for instant confirmation and atelier follow-up.'
              : 'Leave name, email, and phone — we attend every request. No account needed.'}
          </p>
          <form onSubmit={onSubmit} className="mt-3 space-y-2">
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
              I agree to be contacted about this request (email / phone).
            </label>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-[#D4AF37] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-black disabled:opacity-60"
              >
                {submitting ? 'Saving…' : 'Notify me'}
              </button>
              <Link
                href={wishlistHref}
                onClick={() => setOpen(false)}
                className="rounded-full border border-white/15 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-[#b8b0a4]"
              >
                Full form
              </Link>
            </div>
          </form>
        </>
      )}
    </div>
  )
}
