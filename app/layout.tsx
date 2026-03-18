import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const gilroyLight = localFont({
  src: '../public/fonts/Gilroy-Light.otf',
  variable: '--font-gilroy-light',
  display: 'swap',
  weight: '300',
  style: 'normal',
})

const gilroyExtraBold = localFont({
  src: '../public/fonts/Gilroy-ExtraBold.otf',
  variable: '--font-gilroy-extra-bold',
  display: 'swap',
  weight: '800',
  style: 'normal',
})

export const metadata: Metadata = {
  title: 'TechSolutions | Soluciones Digitales Empresariales',
  description: 'Soluciones digitales que hacen crecer tu negocio. Facturación electrónica SUNAT, sistemas POS, desarrollo web a medida e integraciones tecnológicas.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${gilroyLight.variable} ${gilroyExtraBold.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
