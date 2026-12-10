import type { Metadata } from 'next'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  locale: 'is_IS',
  siteName: 'Kristín Stefanía ökukennari',
  title: 'Kristín Stefanía ökukennari',
  description: 'Ökukennsla á beinskiptan og sjálfskiptan bíl á höfuðborgarsvæðinu og Suðurnesjum.',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => ({
  ...defaultOpenGraph,
  ...og,
})
