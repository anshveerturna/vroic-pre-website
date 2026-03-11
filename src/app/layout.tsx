import type { Metadata } from 'next'
import { Inter, Instrument_Serif } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const instrumentSerif = Instrument_Serif({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://vroic.com'),
  title: {
    default: 'vroic — We make AI agents enterprise-ready',
    template: '%s | vroic',
  },
  description:
    'Describe what you need in plain English. vroic builds the workflow, connects your enterprise systems, and runs it — reliably, securely, every time. Deterministic execution, governance, and full observability built in.',
  keywords: [
    'AI agents',
    'enterprise AI',
    'AI automation',
    'deterministic execution',
    'AI governance',
    'workflow automation',
    'natural language workflows',
    'reliable AI',
    'enterprise integrations',
    'AI orchestration',
  ],
  authors: [{ name: 'vroic' }],
  creator: 'vroic',
  publisher: 'vroic',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'vroic — We make AI agents enterprise-ready',
    description:
      'Describe what you need in plain English. vroic builds the workflow, connects your systems, and runs it — reliably, securely, every time.',
    url: 'https://vroic.com',
    siteName: 'vroic',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'vroic — We make AI agents enterprise-ready',
    description:
      'Describe what you need in plain English. vroic builds the workflow, connects your systems, and runs it — reliably, securely, every time.',
  },
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-screen antialiased font-[family-name:var(--font-inter)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'vroic',
              url: 'https://vroic.com',
              description:
                'vroic makes AI agents enterprise-ready. Describe workflows in plain English, connect your systems, and run them reliably, securely, every time.',
              sameAs: [],
            }),
          }}
        />
        {children}
      </body>
    </html>
  )
}
