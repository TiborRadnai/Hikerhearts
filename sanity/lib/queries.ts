import { groq } from 'next-sanity'

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0]{
    siteTitle,
    heroTitle,
    heroSubtitle,
    heroImage,
    aboutTitle,
    aboutText,
    aboutImage,
    galleryStrip,
    youtubeChannelUrl,
    instagramUrl,
    youtubeUrl,
    instagramFollowers,
    instagramPosts
  }
`

export const destinationsQuery = groq`
  *[_type == "destination"] | order(title asc){
    _id,
    title,
    "slug": slug.current,
    country,
    coverImage,
    description
  }
`

export const allPostsQuery = groq`
  *[_type == "post"] | order(publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    category,
    destination->{
      title,
      "slug": slug.current,
      country
    },
    publishedAt,
    mainImage,
    excerpt,
    routeOverview,
    youtubeUrl,
    featuredLatestTrip,
    cardAccentColor,
    trailStats,
    body,
    gallery,
    fieldRating,
  }
`

export const latestTripQuery = groq`
  *[_type == "post" && featuredLatestTrip == true && defined(youtubeUrl)] | order(publishedAt desc)[0]{
    _id,
    title,
    "slug": slug.current,
    category,
    destination->{
      title,
      "slug": slug.current
    },
    mainImage,
    excerpt,
    youtubeUrl
  }
`

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    category,
    destination->{
      title,
      "slug": slug.current,
      country
    },
    publishedAt,
    mainImage,
    excerpt,
    youtubeUrl,
    trailStats,
    body,
    gallery,
    fieldRating,
  }
`

export const aboutPageQuery = groq`*[_type == "aboutPage"][0] {
  kicker,
  title,
  introParagraphs,
  mainImage,
  sideImage,
  accentImage,
  nextKicker,
  nextTitle,
  nextIntro,
  highlights,
  nextImage,
  galleryTitle,
  gallery
}`;