import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { getMessages } from 'next-intl/server'
import Navbar from '@/components/navigation/Navbar'
import Footer from '@/components/navigation/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Hacienda Caballo Campana',
    template: '%s | Hacienda Caballo Campana',
  },
  description: 'Hospedaje, restaurante y eventos en armonía con la naturaleza. Desde 1995.',
  openGraph: {
    siteName: 'Hacienda Caballo Campana',
    images: [
      { url: 'https://hosteriacaballocampana.odoo.com/web/image/416-2777ba51/KRI_4762.jpg' }
    ],
  },
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  const messages = await getMessages()

  return (
    <html lang={locale} className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
