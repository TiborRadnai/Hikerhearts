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
    galleryStrip[]{
      _key,
      _type,
      alt,
      caption,
      asset,
      hotspot,
      crop
    },
    youtubeChannelUrl,
    instagramUrl,
    instagramFollowers,
    instagramPosts
  }
`

export const aboutPageQuery = groq`
  *[_type == "aboutPage"][0] {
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
  }
`