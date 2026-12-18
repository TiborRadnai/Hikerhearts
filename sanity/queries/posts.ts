import { groq } from 'next-sanity'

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
    fieldRating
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
    fieldRating
  }
`