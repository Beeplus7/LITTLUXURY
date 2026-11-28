export type SeoProductCard = {
  name: string
  price: number
  blurb: string
  shopPath: string
  image?: string
}

export type SeoLandingConfig = {
  slug: string
  h1: string
  metaTitle: string
  metaDescription: string
  primaryKeyword: string
  paragraphs: string[]
  products: SeoProductCard[]
  featuredProductUrl: string
  source: string
}

const BASE = 'https://litt-luxury.com'

export const SEO_LANDINGS: SeoLandingConfig[] = [
  {
    slug: 'women-designer-bags',
    h1: 'Women designer bags',
    metaTitle: 'Women designer bags',
    metaDescription:
      'Shop women designer bags from Litt Luxury — Italian leather fringe hobos, Riviera straw totes, and Rosso bucket sets under $300. Get 10% off your first wishlist request.',
    primaryKeyword: 'women designer bags',
    source: 'seo_landing_women_designer_bags',
    featuredProductUrl: `${BASE}/shop/fringe-black`,
    products: [
      {
        name: 'Fringe Muse Hobo',
        price: 298,
        blurb: 'Italian pebble leather with hand-cut fringe movement.',
        shopPath: '/shop/fringe-black',
        image: '/assets/fringe-hero.png',
      },
      {
        name: 'Riviera Straw Tote',
        price: 245,
        blurb: 'Raffia weave, leather trim — coast to city summer carry.',
        shopPath: '/shop/riviera',
        image: '/assets/riviera-hero.png',
      },
      {
        name: 'Rosso Bucket Trio',
        price: 265,
        blurb: 'Three nested mini buckets in cherry, oxblood, and ecru.',
        shopPath: '/shop/rosso',
        image: '/assets/rosso-hero.png',
      },
    ],
    paragraphs: [
      'Women designer bags should do more than look expensive on a shelf — they should move with you, survive seasons, and still read luxury years from now. Litt Luxury is an online atelier built around that idea: ready pieces, transparent pricing, and fast delivery for individual shoppers who know what they want.',
      'If you are searching for women designer bags without the boutique markup, start with three house signatures. The Fringe Muse Hobo is sculpted pebble leather with hand-cut fringe — our most photographed silhouette. The Riviera Straw Tote pairs woven raffia with leather trim for warm-weather city days. The Rosso Bucket Trio nests three mini buckets you can wear solo or clipped together.',
      'Every piece is designed for real wear: magnetic closures, interior organization, dust bags included, and hardware that holds up to daily rotation. We publish live stock on the shop and answer sizing, color, and delivery questions in chat — no phone tree, no appointment required.',
      'Designer handbag culture often pushes you toward waitlists and vague pricing. We publish clear USD prices on every product page so you can compare fairly: hobos, totes, and bucket sets that land under many legacy houses\' entry tiers while keeping artisan construction.',
      'Join the wishlist on this page with your email and phone to claim 10% off your first atelier request on a featured piece. We log consent, send confirmation, and route your request straight to the team — the same path as shop Notify and Reserve. Browse the full collection anytime at litt-luxury.com/shop.',
    ],
  },
  {
    slug: 'fringe-hobo-bag',
    h1: 'Fringe hobo bag',
    metaTitle: 'Fringe hobo bag',
    metaDescription:
      'Buy a fringe hobo bag from Litt Luxury — Fringe Muse Hobo in Italian leather from $298. Hand-cut fringe, fast delivery. Get 10% off when you join the wishlist.',
    primaryKeyword: 'fringe hobo bag',
    source: 'seo_landing_fringe_hobo_bag',
    featuredProductUrl: `${BASE}/shop/fringe-black`,
    products: [
      {
        name: 'Fringe Muse Hobo',
        price: 298,
        blurb: 'Noir pebble leather · hand-cut fringe · $298',
        shopPath: '/shop/fringe-black',
        image: '/assets/fringe-hero.png',
      },
    ],
    paragraphs: [
      'A fringe hobo bag lives or dies on movement — the swing of each cut, the weight of the leather, and how the silhouette sits under your shoulder. The Fringe Muse Hobo is Litt Luxury\'s signature: Italian pebble leather, magnetic closure, and fringe tested for real-world rotation, not just campaign photos.',
      'Shoppers search "fringe hobo bag" when they want drama without costume. Our Muse line keeps the hobo drop clean and wearable: adjustable shoulder strap, interior zip pocket, and hardware chosen to age gracefully. Noir is the bestseller, with Blanc, Oat, Blush, and Emerald runs for collectors who rotate color stories.',
      'At $298 the Fringe Muse Hobo sits in a rare band — artisan detailing and published pricing without opaque boutique quotes. Compare materials openly: 100% Italian pebble, hand-cut fringe with measured drop, dust bag included. That is the same transparency we bring to every PDP on the shop.',
      'When you are ready to buy a fringe hobo, you can checkout on the product page or use chat to order with the atelier. If you want availability pinged first — restocks, new shades, or bundle pricing — leave your email and phone below. We treat wishlist signups as first-party leads with confirmation email and human follow-up.',
      'Claim 10% off your first Fringe Muse request through this landing page. Consent is explicit; your details sync to our incoming-leads queue for GTM and atelier response. Start in Noir or explore every shade in the Fringe family — then wear it somewhere the fringe can move.',
    ],
  },
  {
    slug: 'riviera-straw-tote',
    h1: 'Riviera straw tote',
    metaTitle: 'Riviera straw tote',
    metaDescription:
      'Riviera straw tote — woven raffia with leather trim, $245. Summer designer tote from Litt Luxury. Wishlist for 10% off and priority atelier follow-up.',
    primaryKeyword: 'riviera straw tote',
    source: 'seo_landing_riviera_straw_tote',
    featuredProductUrl: `${BASE}/shop/riviera`,
    products: [
      {
        name: 'Riviera Straw Tote',
        price: 245,
        blurb: 'Raffia + leather trim · natural & noir colorways',
        shopPath: '/shop/riviera',
        image: '/assets/riviera-hero.png',
      },
    ],
    paragraphs: [
      'The Riviera straw tote answers a specific search: a summer designer bag that is not flimsy resort plastic. Litt Luxury weaves raffia with structured leather trim, reinforced handles, and an interior that can handle phone, wallet, and sunglasses without losing shape by August.',
      'Straw totes trend every year; the difference is construction. Riviera is built for city heat and coastal weekends alike — breathable body, grounded base, and colorways from natural oat to noir for evening. At $245 it is an entry luxury carry that still reads intentional beside leather hobos.',
      'Customers looking for a riviera straw tote often compare size and strap drop. Our PDP lists measurements, variant stock, and live photos so you know what arrives at your door. Pair it with a Fringe Muse for shoulder rotation or wear Riviera solo when linen, denim, or a slip dress sets the tone.',
      'Inventory for summer lines moves quickly. If your size or color is waitlisted, submit the form below with email and phone — we will confirm by email and text when your tote is allocatable. This is the same incoming-leads pipeline that powers shop Notify Me and admin Incoming Leads.',
      'Get 10% off your first Riviera request when you join through this page. Consent is required; we do not cold-email from social scrapes — only shoppers who raise their hand here or on the shop. Open the live product card, then lock your discount with the wishlist CTA.',
    ],
  },
  {
    slug: 'rosso-bucket-trio',
    h1: 'Rosso bucket trio',
    metaTitle: 'Rosso bucket trio',
    metaDescription:
      'Rosso bucket trio — three nested mini designer buckets, $265. Litt Luxury Italian nappa set. Wishlist + 10% off for priority order handling.',
    primaryKeyword: 'rosso bucket trio',
    source: 'seo_landing_rosso_bucket_trio',
    featuredProductUrl: `${BASE}/shop/rosso`,
    products: [
      {
        name: 'Rosso Bucket Trio',
        price: 265,
        blurb: '3 nested buckets · detachable chain trio',
        shopPath: '/shop/rosso',
        image: '/assets/rosso-hero.png',
      },
    ],
    paragraphs: [
      'The Rosso bucket trio is for shoppers who want modular drama: three mini buckets in cherry, oxblood, and ecru that nest together or clip apart for different outfits. Search interest in bucket bags keeps rising; our answer is a set, not a single one-note pouch.',
      'Italian nappa keeps the trio soft but structured. Detachable chains let you wear one bucket crossbody or cluster all three for evening. Total weight is tuned so the set feels luxe, not theatrical. At $265 the trio undercuts many single designer buckets while delivering three carries in one box.',
      'Bucket bags polarize — you either love the shape or you do not. Rosso is designed for converts: proportional openings, interior that fits essentials, and color blocking that photographs well without screaming logo. Stock by variant (red, noir, blanc, ivory) is visible on the shop PDP.',
      'Use the wishlist form when you want the atelier to hold or ship a specific variant. Email plus phone is required so we can confirm allocation and send your 10% landing offer. Requests hit /api/incoming-leads and sync to GTM as organic contactable leads — real buyers, not scraped usernames.',
      'Click through to the Rosso product card, then submit below for 10% off your first trio request. Whether you wear Rosso as a set or split the buckets across your week, you get the same fast delivery promise as every Litt Luxury order.',
    ],
  },
  {
    slug: 'designer-bags-under-300',
    h1: 'Designer bags under $300',
    metaTitle: 'Designer bags under $300',
    metaDescription:
      'Designer bags under $300 — Fringe Muse $298, Riviera Tote $245, Rosso Bucket $265. Litt Luxury wishlist with 10% off for new requests.',
    primaryKeyword: 'designer bags under $300',
    source: 'seo_landing_designer_bags_under_300',
    featuredProductUrl: `${BASE}/shop`,
    products: [
      {
        name: 'Fringe Muse Hobo',
        price: 298,
        blurb: 'Signature fringe leather hobo',
        shopPath: '/shop/fringe-black',
        image: '/assets/fringe-hero.png',
      },
      {
        name: 'Riviera Straw Tote',
        price: 245,
        blurb: 'Summer raffia tote',
        shopPath: '/shop/riviera',
        image: '/assets/riviera-hero.png',
      },
      {
        name: 'Rosso Bucket Trio',
        price: 265,
        blurb: 'Triple nested buckets',
        shopPath: '/shop/rosso',
        image: '/assets/rosso-hero.png',
      },
    ],
    paragraphs: [
      'Searching designer bags under $300 usually means you want the look and materials of luxury without crossing into four-figure territory. Litt Luxury builds around published prices: hobos, totes, and bucket sets that stay under $300 while using Italian leather, hand-finished fringe, and woven raffia you can inspect on every product page.',
      'Our price ladder is simple. Fringe Muse Hobo at $298 is the house icon — pebble leather, fringe movement, multiple color runs. Riviera Straw Tote at $245 covers warm-weather rotation. Rosso Bucket Trio at $265 delivers three mini bags in one purchase. Together they map the three most common searches we see from US shoppers.',
      'Under-$300 does not mean compromise on service. Chat to order, cart checkout, and wishlist capture all route to the same atelier queue. When you submit email and phone on this page, you claim 10% off your first logged request and receive confirmation — that is how we separate real buyers from passive social listening.',
      'Compare total cost honestly: legacy houses often start well above $300 for diffusion lines. We focus on ready stock, clear USD pricing, and fast delivery narratives you can verify in reviews and PDP detail. Filter the shop by category or open each card below to see live variants.',
      'Use the form to tell us which sub-$300 piece you want prioritized. Intent is wishlist by default; add notes for color or delivery timing. Your lead feeds Organic contactable on GTM and triggers human follow-up — the growth loop we are building alongside SEO pages like this one.',
    ],
  },
]

export function getSeoLanding(slug: string): SeoLandingConfig | undefined {
  return SEO_LANDINGS.find((l) => l.slug === slug)
}