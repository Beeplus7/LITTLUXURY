import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SeoLandingClient } from '@/components/SeoLandingClient'
import { getSeoLanding } from '@/lib/seoLandings'

const slug = 'riviera-straw-tote'
const landing = getSeoLanding(slug)

export const metadata: Metadata = landing
  ? {
      title: landing.metaTitle,
      description: landing.metaDescription,
      alternates: { canonical: `https://litt-luxury.com/${slug}` },
    }
  : {}

export default function RivieraStrawTotePage() {
  if (!landing) notFound()
  return <SeoLandingClient landing={landing} />
}