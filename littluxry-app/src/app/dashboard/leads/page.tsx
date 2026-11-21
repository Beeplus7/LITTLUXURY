'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { ExternalLink, Phone, RefreshCw } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/cn'
import { useToast } from '@/lib/toast'
import type {
  IncomingLead,
  LeadIntent,
  LeadStatus,
} from '@/lib/incomingLeads'

type Filter = 'all' | LeadIntent | 'new'

const INTENT_LABEL: Record<LeadIntent, string> = {
  order_now: 'Order now',
  chat_order: 'Chatbot',
  wishlist: 'Wishlist',
}

export default function IncomingLeadsPage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [leads, setLeads] = useState<IncomingLead[]>([])
  const [newCount, setNewCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const load = useCallback(async () => {
    if (!user?.email) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/incoming-leads', {
        headers: { 'x-shop-actor': user.email },
        cache: 'no-store',
      })
      const data = (await res.json()) as {
        leads?: IncomingLead[]
        newCount?: number
        error?: string
      }
      if (!res.ok) throw new Error(data.error || 'Could not load leads')
      setLeads(data.leads || [])
      setNewCount(data.newCount || 0)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Load failed')
    } finally {
      setLoading(false)
    }
  }, [user?.email])

  useEffect(() => {
    void load()
  }, [load])

  const visible = useMemo(() => {
    return leads.filter((l) => {
      if (filter === 'all') return true
      if (filter === 'new') return l.status === 'new'
      return l.intent === filter
    })
  }, [leads, filter])

  async function setStatus(id: string, status: LeadStatus) {
    if (!user?.email) return
    try {
      const res = await fetch('/api/incoming-leads', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-shop-actor': user.email,
        },
        body: JSON.stringify({ id, status }),
      })
      const data = (await res.json()) as {
        lead?: IncomingLead
        newCount?: number
        error?: string
      }
      if (!res.ok) throw new Error(data.error || 'Update failed')
      setLeads((prev) =>
        prev.map((l) => (l.id === id && data.lead ? data.lead : l)),
      )
      if (typeof data.newCount === 'number') setNewCount(data.newCount)
      toast(`Marked ${status}`)
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Update failed')
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="serif text-3xl">Incoming Leads</h1>
          <p className="mt-1 text-[13px] text-[#8a8a8a]">
            Order now · chatbot · wishlist — attend with email & phone
            {newCount ? ` · ${newCount} new` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            void load()
            toast('Leads refreshed')
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] uppercase tracking-wider text-[#b8b0a4]"
        >
          <RefreshCw size={12} /> Refresh
        </button>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {(
          [
            ['all', 'All'],
            ['new', 'New'],
            ['order_now', 'Order now'],
            ['chat_order', 'Chatbot'],
            ['wishlist', 'Wishlist'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={cn(
              'rounded-full border px-3 py-1 text-[11px] uppercase tracking-wider',
              filter === id
                ? 'border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#D4AF37]'
                : 'border-[#2a2a2a] text-[#9a9a9a]',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {error ? <p className="mb-4 text-sm text-red-300">{error}</p> : null}

      {loading && !leads.length ? (
        <div className="rounded-2xl border border-white/10 py-16 text-center text-sm text-[#b8b0a4]">
          Loading leads…
        </div>
      ) : null}

      {!loading && !visible.length ? (
        <div className="rounded-2xl border border-white/10 py-16 text-center text-sm text-[#b8b0a4]">
          No leads in this filter yet.
        </div>
      ) : null}

      {visible.length ? (
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="min-w-full text-left text-[13px]">
            <thead className="border-b border-white/10 bg-white/[0.03] text-[11px] uppercase tracking-wider text-[#8a8a8a]">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium">Intent</th>
                <th className="px-4 py-3 font-medium">Interest</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Created</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((l) => (
                <tr
                  key={l.id}
                  className="border-b border-white/5 align-top last:border-0"
                >
                  <td className="px-4 py-3 font-medium text-[#e8e6e1]">
                    {l.name}
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={`mailto:${l.email}`}
                      className="text-[#D4AF37] hover:underline"
                    >
                      {l.email}
                    </a>
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={`tel:${l.phone.replace(/\s/g, '')}`}
                      className="inline-flex items-center gap-1 text-[#D4AF37] hover:underline"
                    >
                      <Phone size={12} />
                      {l.phone}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-[#b8b0a4]">
                    {INTENT_LABEL[l.intent]}
                  </td>
                  <td className="max-w-[220px] px-4 py-3 text-[#9a948a]">
                    <div className="truncate">
                      {[l.brands, l.interests].filter(Boolean).join(' · ') ||
                        '—'}
                    </div>
                    {l.productUrl ? (
                      <a
                        href={l.productUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#D4AF37]"
                      >
                        Product <ExternalLink size={10} />
                      </a>
                    ) : null}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        'rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider',
                        l.status === 'new'
                          ? 'border-[#D4AF37]/40 text-[#D4AF37]'
                          : l.status === 'attending'
                            ? 'border-sky-400/40 text-sky-300'
                            : 'border-white/15 text-[#8a8a8a]',
                      )}
                    >
                      {l.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[#8a8a8a]">
                    {new Date(l.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      {l.status !== 'attending' ? (
                        <button
                          type="button"
                          onClick={() => void setStatus(l.id, 'attending')}
                          className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#b8b0a4]"
                        >
                          Attend
                        </button>
                      ) : null}
                      {l.status !== 'done' ? (
                        <button
                          type="button"
                          onClick={() => void setStatus(l.id, 'done')}
                          className="rounded-full border border-[#D4AF37]/30 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#D4AF37]"
                        >
                          Done
                        </button>
                      ) : null}
                      {l.status === 'done' ? (
                        <button
                          type="button"
                          onClick={() => void setStatus(l.id, 'new')}
                          className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#b8b0a4]"
                        >
                          Reopen
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  )
}
