import type { SanityImage } from './media'

export interface DestinationCoordinates {
  lng?: number
  lat?: number
}

export interface Destination {
  _id: string
  title: string
  slug: string
  country?: string
  coverImage?: SanityImage
  description?: string
  regionLabel?: string
  summary?: string
  coordinates?: DestinationCoordinates
  showOnMap?: boolean
}

export interface DestinationPinLinks {
  journal?: string
  hikes?: string
  cityWalks?: string
  gallery?: string
}

export interface DestinationPin {
  id: string
  name: string
  country: string
  regionLabel: string
  coordinates: [number, number]
  summary: string
  storiesCount: number
  hikesCount: number
  cityWalksCount: number
  image?: string
  links: DestinationPinLinks
}

export type ViewPreset = 'world' | 'europe'

export interface TransformState {
  x: number
  y: number
  k: number
}