import { groq } from 'next-sanity'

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
export const mapDestinationsQuery = /* groq */ `
  *[
    _type == "destination"
    && coalesce(showOnMap, true) == true
    && defined(coordinates.lng)
    && defined(coordinates.lat)
  ] | order(title asc) {
    "id": _id,
    "name": title,
    "slug": slug.current,
    country,
    regionLabel,
    "summary": coalesce(summary, description, ""),
    "coordinates": [coordinates.lng, coordinates.lat],
    "image": coverImage.asset->url,
    "storiesCount": count(*[_type == "post" && references(^._id)]),
    "hikesCount": count(*[_type == "post" && references(^._id) && category == "hiking"]),
    "cityWalksCount": count(*[_type == "post" && references(^._id) && category == "city-walks"])
  }
`