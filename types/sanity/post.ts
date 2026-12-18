import type { SanityImage } from './media'

export interface TrailStats {
  distance?: string
  elevation?: string
  duration?: string
  difficulty?: 'Easy' | 'Moderate' | 'Challenging'
}

export type CardAccentColor = 'sage' | 'sand' | 'blue' | 'blush' | 'slate'

export interface PostDestinationRef {
  title: string
  slug: string
  country?: string
}

export interface PostFieldRating {
  views?: number
  crowd?: number
  condition?: number
  overall?: number
  note?: string
}

export interface Post {
  _id: string
  title: string
  slug: string
  category: 'hiking' | 'city-walks'
  destination: PostDestinationRef
  publishedAt: string
  mainImage: SanityImage
  excerpt: string
  youtubeUrl?: string
  featuredLatestTrip?: boolean
  cardAccentColor?: CardAccentColor
  trailStats?: TrailStats
  body?: unknown[]
  gallery?: SanityImage[]
  routeOverview?: string
  fieldRating?: PostFieldRating
}