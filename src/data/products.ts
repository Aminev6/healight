export type CategorySlug = 'bougies' | 'melts' | 'bruleur' | 'coffret'

export type Scent = {
  id: string
  name: string
  notes: string
  accent: string
  accentSoft: string
  image?: string
  price?: number
}

export type Category = {
  slug: CategorySlug
  title: string
  subtitle: string
  description: string
  price: number
  image: string
}

export const bougiesScents: Scent[] = [
  {
    id: 'vanille',
    name: 'Vanille',
    notes:
      'Une senteur douce et gourmande pour un moment de détente absolue. Bougie de massage naturelle aux huiles végétales nourrissantes.',
    accent: '#c9a36b',
    accentSoft: '#f2e4cf',
    image: '/images/bougies/vanille.png',
    price: 200,
  },
  {
    id: 'rose',
    name: 'Rose',
    notes:
      'Une senteur florale délicate pour apaiser l’esprit et nourrir la peau. Bougie de massage naturelle aux huiles végétales nourrissantes.',
    accent: '#d7a0a8',
    accentSoft: '#f4dde1',
    image: '/images/bougies/rose.png',
    price: 200,
  },
  {
    id: 'menthe',
    name: 'Menthe',
    notes:
      'Une senteur fraîche et apaisante pour libérer les tensions et purifier l’esprit. Bougie de massage naturelle aux huiles végétales nourrissantes.',
    accent: '#8fa58a',
    accentSoft: '#e1ebe0',
    image: '/images/bougies/menthe.png',
    price: 200,
  },
  {
    id: 'argan',
    name: 'Argan',
    notes:
      'Une senteur douce et chaleureuse pour une sensation de confort absolu. Bougie de massage naturelle aux huiles végétales nourrissantes.',
    accent: '#b8896a',
    accentSoft: '#f0dcc8',
    image: '/images/bougies/argan.png',
    price: 220,
  },
  {
    id: 'jasmin',
    name: 'Jasmin',
    notes:
      'Une senteur florale envoûtante pour une sensation de bien-être profond. Bougie de massage naturelle aux huiles végétales nourrissantes.',
    accent: '#d8c3a5',
    accentSoft: '#f5efe6',
    image: '/images/bougies/jasmin.png',
    price: 200,
  },
  {
    id: 'citron',
    name: 'Citron',
    notes:
      'Une senteur fraîche et pétillante pour revigorer le corps et l’esprit. Bougie de massage naturelle aux huiles végétales nourrissantes.',
    accent: '#e2c46d',
    accentSoft: '#f8f0d2',
    image: '/images/bougies/citron.png',
    price: 200,
  },
]

export const meltsScents: Scent[] = [
  {
    id: 'vanille',
    name: 'Vanille',
    notes:
      'Une senteur douce et gourmande pour un moment de détente absolue. Fondants floraux en cire naturelle à fondre dans un brûleur.',
    accent: '#c9a36b',
    accentSoft: '#f2e4cf',
    image: '/images/melts/vanille.png',
    price: 30,
  },
  {
    id: 'rose',
    name: 'Rose',
    notes:
      'Une senteur florale délicate pour apaiser l’esprit et envelopper la pièce. Fondants floraux en cire naturelle à fondre dans un brûleur.',
    accent: '#d7a0a8',
    accentSoft: '#f4dde1',
    image: '/images/melts/rose.png',
    price: 30,
  },
  {
    id: 'menthe',
    name: 'Menthe',
    notes:
      'Une senteur fraîche et apaisante pour libérer les tensions et purifier l’esprit. Fondants floraux en cire naturelle à fondre dans un brûleur.',
    accent: '#8fa58a',
    accentSoft: '#e1ebe0',
    image: '/images/melts/menthe.png',
    price: 30,
  },
  {
    id: 'argan',
    name: 'Argan',
    notes:
      'Une senteur douce et chaleureuse pour une sensation de confort absolu. Fondants floraux en cire naturelle à fondre dans un brûleur.',
    accent: '#b8896a',
    accentSoft: '#f0dcc8',
    image: '/images/melts/argan.png',
    price: 40,
  },
  {
    id: 'jasmin',
    name: 'Jasmin',
    notes:
      'Une senteur florale envoûtante pour une sensation de bien-être profond. Fondants floraux en cire naturelle à fondre dans un brûleur.',
    accent: '#d8c3a5',
    accentSoft: '#f5efe6',
    image: '/images/melts/jasmin.png',
    price: 30,
  },
  {
    id: 'citron',
    name: 'Citron',
    notes:
      'Une senteur fraîche et pétillante pour revigorer le corps et l’esprit. Fondants floraux en cire naturelle à fondre dans un brûleur.',
    accent: '#e2c46d',
    accentSoft: '#f8f0d2',
    image: '/images/melts/citron.png',
    price: 30,
  },
]

export const bruleurScents: Scent[] = [
  {
    id: 'ceramique',
    name: 'Brûleur céramique',
    notes:
      'Céramique émaillée beige mouchetée, avec coupelle amovible pour fondre huiles parfumées ou melts.',
    accent: '#d8c3a5',
    accentSoft: '#f5efe6',
    image: '/images/bruleur/collection.png',
  },
]

export const coffretScents: Scent[] = [
  {
    id: 'candle-melts',
    name: 'Coffret Candle Melts',
    notes:
      'Trois fondants floraux aux parfums citron, vanille et menthe, présentés dans un écrin rigide.',
    accent: '#c9a36b',
    accentSoft: '#f2e4cf',
    image: '/images/coffret/collection.png',
  },
]

export const scentsByCategory: Record<CategorySlug, Scent[]> = {
  bougies: bougiesScents,
  melts: meltsScents,
  bruleur: bruleurScents,
  coffret: coffretScents,
}

export const categories: Category[] = [
  {
    slug: 'bougies',
    title: 'Bougies',
    subtitle: 'Bougie 2 en 1',
    description:
      'Cire de soja et d’abeille, huile d’argan et pot artisanal. Une flamme qui se transforme en huile de massage nourrissante.',
    price: 200,
    image: '/images/bougies/collection.png',
  },
  {
    slug: 'melts',
    title: 'Melts',
    subtitle: 'Cire parfumée',
    description:
      'Six fondants floraux en cire naturelle aux parfums délicats, à fondre dans un brûleur pour une atmosphère relaxante.',
    price: 30,
    image: '/images/melts/collection.png',
  },
  {
    slug: 'bruleur',
    title: 'Brûleur',
    subtitle: 'Céramique artisanale',
    description:
      'Céramique émaillée beige mouchetée, avec coupelle amovible pour fondre huiles parfumées ou melts.',
    price: 75,
    image: '/images/bruleur/collection.png',
  },
  {
    slug: 'coffret',
    title: 'Coffret',
    subtitle: 'Rituel complet',
    description:
      'Trois fondants floraux aux parfums citron, vanille et menthe, réunis dans un écrin rigide.',
    price: 65,
    image: '/images/coffret/collection.png',
  },
]

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug)
}

export function getScentsForCategory(slug: CategorySlug): Scent[] {
  return scentsByCategory[slug]
}

export function formatPrice(price: number): string {
  return `${price} DH`
}

export function getScentPrice(scent: Scent, category: Category): number {
  return scent.price ?? category.price
}

export function getCategoryPriceLabel(category: Category, scents: Scent[]): string {
  const prices = scents.map((scent) => getScentPrice(scent, category))
  const min = Math.min(...prices)
  const max = Math.max(...prices)

  if (min === max) {
    return formatPrice(min)
  }

  return `${formatPrice(min)} - ${formatPrice(max)}`
}
