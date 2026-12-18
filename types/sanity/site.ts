import type { SanityImage, SanityImageField } from './media'

export interface SiteSettings {
  siteTitle?: string
  heroTitle?: string
  heroSubtitle?: string
  heroImage?: SanityImage
  aboutTitle?: string
  aboutText?: string
  aboutImage?: SanityImage
  galleryStrip?: SanityImage[]
  youtubeChannelUrl?: string
  instagramUrl?: string
  instagramFollowers?: number | null
  instagramPosts?: number | null
}

export interface AboutPage {
  kicker?: string
  title?: string
  introParagraphs?: string[]
  mainImage?: SanityImageField
  sideImage?: SanityImageField
  accentImage?: SanityImageField
  nextKicker?: string
  nextTitle?: string
  nextIntro?: string
  highlights?: string[]
  nextImage?: SanityImageField
  galleryTitle?: string
  gallery?: SanityImageField[]
}