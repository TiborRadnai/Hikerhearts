export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
  caption?: string
}

export interface Destination {
  _id: string
  title: string
  slug: string
  country?: string
  coverImage?: SanityImage
  description?: string
}

export interface TrailStats {
  distance?: string
  elevation?: string
  duration?: string
  difficulty?: 'Easy' | 'Moderate' | 'Challenging'
}

export type CardAccentColor = 'sage' | 'sand' | 'blue' | 'blush' | 'slate'

export interface Post {
  _id: string
  title: string
  slug: string
  category: 'hiking' | 'city-walks'
  destination: {
    title: string
    slug: string
    country?: string
  }
  publishedAt: string
  mainImage: SanityImage
  excerpt: string
  youtubeUrl?: string
  featuredLatestTrip?: boolean
  cardAccentColor?: CardAccentColor
  trailStats?: TrailStats
  body?: unknown[]
  gallery?: SanityImage[]
  routeOverview?: string;
  fieldRating?: {
    views?: number;
    crowd?: number;
    condition?: number;
    overall?: number;
    note?: string;
  };
}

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
  instagramFollowers?: number | null;
  instagramPosts?: number | null;
}

export interface SanityImageField {
  _type?: "image";
  asset?: {
    _ref?: string;
    _type?: "reference";
  };
  alt?: string;
}

export interface AboutPage {
  kicker?: string;
  title?: string;
  introParagraphs?: string[];
  mainImage?: SanityImageField;
  sideImage?: SanityImageField;
  accentImage?: SanityImageField;
  nextKicker?: string;
  nextTitle?: string;
  nextIntro?: string;
  highlights?: string[];
  nextImage?: SanityImageField;
  galleryTitle?: string;
  gallery?: SanityImageField[];
}