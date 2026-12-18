export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
  caption?: string
}

export interface SanityImageField {
  _type?: 'image'
  asset?: {
    _ref?: string
    _type?: 'reference'
  }
  alt?: string
  caption?: string
}