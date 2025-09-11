import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import BackgroundWave from './components/BackgroundWave'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Doğuş Yaman - Frontend Developer Portfolio',
    template: '%s | Doğuş Yaman'
  },
  description: 'Doğuş Yaman - Junior Frontend Developer specializing in React.js, Next.js, TypeScript, and modern web technologies. Building innovative digital solutions and user-friendly applications.',
  keywords: [
    'Doğuş Yaman',
    'Frontend Developer',
    'React Developer',
    'Next.js Developer',
    'TypeScript',
    'JavaScript',
    'Web Developer',
    'Portfolio',
    'UI/UX',
    'Responsive Design',
    'Modern Web Technologies',
    'React Native',
    'Mobile Development'
  ],
  authors: [{ name: 'Doğuş Yaman' }],
  creator: 'Doğuş Yaman',
  publisher: 'Doğuş Yaman',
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
    type: 'website',
    locale: 'en_US',
    url: 'https://dogusyaman.vercel.app',
    title: 'Doğuş Yaman - Frontend Developer Portfolio',
    description: 'Junior Frontend Developer specializing in React.js, Next.js, TypeScript, and modern web technologies. Building innovative digital solutions.',
    siteName: 'Doğuş Yaman Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Doğuş Yaman - Frontend Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Doğuş Yaman - Frontend Developer Portfolio',
    description: 'Junior Frontend Developer specializing in React.js, Next.js, TypeScript, and modern web technologies.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://dogusyaman.vercel.app',
  },
  category: 'technology',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Doğuş Yaman',
    jobTitle: 'Frontend Developer',
    description: 'Junior Frontend Developer specializing in React.js, Next.js, TypeScript, and modern web technologies.',
    url: 'https://dogusyaman.vercel.app',
    sameAs: [
      'https://github.com/yamandogus',
      'https://linkedin.com/in/dogusyaman',
      'https://medium.com/@yamandogus251'
    ],
    knowsAbout: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'React Native',
      'Node.js',
      'Git'
    ],
    alumniOf: {
      '@type': 'Organization',
      'name': 'OnlyJS Academy'
    },
    worksFor: {
      '@type': 'Organization',
      'name': 'Turkcell Global Bilgi'
    }
  }

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#1a202c" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="format-detection" content="telephone=no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <BackgroundWave />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
