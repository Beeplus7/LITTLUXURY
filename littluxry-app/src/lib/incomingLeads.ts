import { mkdir, readFile, writeFile } from 'fs/promises'
import path from 'path'

export type LeadIntent = 'order_now' | 'chat_order' | 'wishlist'
export type LeadStatus = 'new' | 'attending' | 'done'

export type IncomingLead = {
  id: string
  intent: LeadIntent
  name: string
  email: string
  phone: string
  location?: string
  brands?: string
  interests?: string
  productUrl?: string
  notes?: string
  consent: boolean
  status: LeadStatus
  source: string
  createdAt: string
  updatedAt: string
}

function dataDir() {
  return path.join(process.cwd(), 'data')
}

function pathFile() {
  return path.join(dataDir(), 'incoming-leads.json')
}

async function readAll(): Promise<IncomingLead[]> {
  try {
    const raw = await readFile(pathFile(), 'utf8')
    const parsed = JSON.parse(raw) as { leads?: IncomingLead[] }
    return Array.isArray(parsed.leads) ? parsed.leads : []
  } catch {
    return []
  }
}

async function writeAll(leads: IncomingLead[]) {
  await mkdir(dataDir(), { recursive: true })
  await writeFile(
    pathFile(),
    JSON.stringify({ updatedAt: new Date().toISOString(), leads }, null, 2),
    'utf8',
  )
}

export async function listIncomingLeads(): Promise<IncomingLead[]> {
  const leads = await readAll()
  return leads.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function newIncomingLeadCount(): Promise<number> {
  return (await readAll()).filter((l) => l.status === 'new').length
}

export async function createIncomingLead(
  input: Omit<IncomingLead, 'id' | 'status' | 'createdAt' | 'updatedAt'>,
): Promise<IncomingLead> {
  const list = await readAll()
  const now = new Date().toISOString()
  const lead: IncomingLead = {
    ...input,
    id: `lead-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    status: 'new',
    createdAt: now,
    updatedAt: now,
  }
  await writeAll([lead, ...list].slice(0, 500))
  return lead
}

export async function updateIncomingLeadStatus(
  id: string,
  status: LeadStatus,
): Promise<IncomingLead | null> {
  const list = await readAll()
  let updated: IncomingLead | null = null
  const next = list.map((l) => {
    if (l.id !== id) return l
    updated = {
      ...l,
      status,
      updatedAt: new Date().toISOString(),
    }
    return updated
  })
  if (!updated) return null
  await writeAll(next)
  return updated
}
