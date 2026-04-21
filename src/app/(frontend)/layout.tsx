import type { Metadata } from 'next'
import { Manrope, Inter } from 'next/font/google'
import '../globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '600', '700', '800'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Kristín Stefanía - Ökukennsla',
  description:
    'Fagleg B-réttinda ökukennsla á höfuðborgarsvæðinu og Suðurnesjum. Beinskipting og sjálfskipting.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="is">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${manrope.variable} ${inter.variable} bg-background text-on-surface font-body`}
      >
        {children}
      </body>
    </html>
  )
}
