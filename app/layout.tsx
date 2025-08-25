import Script from 'next/script'
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.otrodya.com/'),
  title: {
    default: 'ОТРОДЬЯ',
    template: '%s — ОТРОДЬЯ'
  },
  description: 'OTRODYA: эксклюзивные дизайны для тех, кто не боится выделяться. Новая коллекция — смотрите детали и новинки.',
  alternates: {
    canonical: '/'
  },
  icons: {
    icon: [
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' }
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [{ rel: 'manifest', url: '/site.webmanifest' }]
  },
  openGraph: {
    title: 'ОТРОДЬЯ',
    description: 'OTRODYA: эксклюзивные дизайны для тех, кто не боится выделяться.',
    url: '/',
    siteName: 'OTRODYA',
    locale: 'ru_RU',
    type: 'website'
  }
};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      
<Script id="org-jsonld" type="application/ld+json" strategy="afterInteractive"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Organization", "name": "ОТРОДЬЯ", "url": "https://www.otrodya.com/", "logo": "https://www.otrodya.com/logo-112.png"}) }} />
<Script id="web-jsonld" type="application/ld+json" strategy="afterInteractive"
  dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebSite", "name": "OTRODYA", "alternateName": "ОТРОДЬЯ", "url": "https://www.otrodya.com/"}) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
