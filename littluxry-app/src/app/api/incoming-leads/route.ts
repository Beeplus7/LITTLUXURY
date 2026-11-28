import { NextResponse } from 'next/server'
import { pushAdminNotification } from '@/lib/adminNotifications'
import {
  createIncomingLead,
  listIncomingLeads,
  newIncomingLeadCount,
  updateIncomingLeadStatus,
  type LeadIntent,
  type LeadStatus,
} from '@/lib/incomingLeads'
import { assertShopActor } from '@/lib/shopActor'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const INTENTS: LeadIntent[] = ['order_now', 'chat_order', 'wishlist']
const STATUSES: LeadStatus[] = ['new', 'attending', 'done']

function clean(s: unknown, max = 500) {
  return String(s ?? '')
    .trim()
    .slice(0, max)
}

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

function isPhone(v: string) {
  const digits = v.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15
}

export async function GET(request: Request) {
  const actor = await assertShopActor(request)
  if (!actor.ok) {
    return NextResponse.json({ error: 'Not authorized' }, { status: 403 })
  }
  const leads = await listIncomingLeads()
  return NextResponse.json({
    ok: true,
    leads,
    newCount: await newIncomingLeadCount(),
  })
}

export async function POST(request: Request) {
  let body: Record<string, unknown> = {}
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const intent = clean(body.intent, 40) as LeadIntent
  const name = clean(body.name, 80)
  const email = clean(body.email, 120).toLowerCase()
  const phone = clean(body.phone, 40)
  const location = clean(body.location, 120)
  const brands = clean(body.brands, 500)
  const interests = clean(body.interests, 500)
  const productUrl = clean(body.productUrl ?? body.product_url, 500)
  const notes = clean(body.notes, 1000)
  const consent = Boolean(body.consent)
  const source = clean(body.source, 80) || 'wishlist_page'

  if (!INTENTS.includes(intent)) {
    return NextResponse.json(
      { error: 'intent must be order_now, chat_order, or wishlist' },
      { status: 400 },
    )
  }
  if (name.length < 2) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 })
  }
  if (!email || !isEmail(email)) {
    return NextResponse.json(
      { error: 'A valid email is required' },
      { status: 400 },
    )
  }
  if (!phone || !isPhone(phone)) {
    return NextResponse.json(
      { error: 'A valid contact number is required' },
      { status: 400 },
    )
  }
  if (!consent) {
    return NextResponse.json(
      { error: 'Consent is required to submit' },
      { status: 400 },
    )
  }

  const lead = await createIncomingLead({
    intent,
    name,
    email,
    phone,
    location: location || 'USA',
    brands,
    interests,
    productUrl,
    notes,
    consent,
    source,
  })

  const intentLabel =
    intent === 'order_now'
      ? 'Order now'
      : intent === 'chat_order'
        ? 'Chatbot order'
        : 'Wishlist'

  await pushAdminNotification({
    type: 'system',
    title: `Incoming lead · ${intentLabel}`,
    body: `${name} · ${email} · ${phone}${brands ? ` · ${brands}` : ''}`,
    href: '/dashboard/leads',
    meta: {
      leadId: lead.id,
      intent,
      email,
      phone,
    },
  })

  // Forward to GTM monitor (best-effort; same VPS)
  try {
    const gtmUrl =
      process.env.GTM_SHOP_LEAD_URL ||
      'http://127.0.0.1:3022/api/shop-lead'
    await fetch(gtmUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.GTM_SYNC_KEY
          ? { 'x-gtm-sync-key': process.env.GTM_SYNC_KEY }
          : {}),
      },
      body: JSON.stringify({
        id: lead.id,
        intent: lead.intent,
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        location: lead.location,
        brands: lead.brands,
        interests: lead.interests,
        productUrl: lead.productUrl,
        notes: lead.notes,
        source: lead.source,
        utmSource: clean(body.utmSource ?? body.utm_source, 80),
        utmMedium: clean(body.utmMedium ?? body.utm_medium, 80),
        utmCampaign: clean(body.utmCampaign ?? body.utm_campaign, 120),
        createdAt: lead.createdAt,
      }),
    })
  } catch {
    /* GTM may be offline — shop lead still saved */
  }

  return NextResponse.json({ ok: true, lead })
}

export async function PATCH(request: Request) {
  const actor = await assertShopActor(request)
  if (!actor.ok) {
    return NextResponse.json({ error: 'Not authorized' }, { status: 403 })
  }

  let body: { id?: string; status?: string } = {}
  try {
    body = (await request.json()) as typeof body
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const id = clean(body.id, 80)
  const status = clean(body.status, 20) as LeadStatus
  if (!id || !STATUSES.includes(status)) {
    return NextResponse.json(
      { error: 'id and status (new|attending|done) required' },
      { status: 400 },
    )
  }

  const lead = await updateIncomingLeadStatus(id, status)
  if (!lead) {
    return NextResponse.json({ error: 'Lead not found' }, { status: 404 })
  }

  return NextResponse.json({
    ok: true,
    lead,
    newCount: await newIncomingLeadCount(),
  })
}
