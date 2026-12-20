import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import ChatAssistant from '@/components/ChatAssistant';
import ScrollEffects from '@/components/ScrollEffects';
import { SITE_CONFIG } from '@/data/portfolio';
import './globals.css';

const fredoka = localFont({
  src: './fonts/fredoka-latin.woff2',
  weight: '600 700',
  variable: '--font-fredoka',
  display: 'swap',
});

const plusJakarta = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '400 800',
  variable: '--font-jakarta',
  display: 'swap',
});

const spaceMono = localFont({
  src: [
    { path: './fonts/space-mono-regular-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/space-mono-bold-latin.woff2', weight: '700', style: 'normal' },
  ],
  adjustFontFallback: false,
  preload: false,
  variable: '--font-spacemono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: '/assets/favicon.svg', type: 'image/svg+xml' }],
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.ogDescription,
    type: 'website',
    url: '/',
    locale: 'id_ID',
    images: [
      {
        url: '/assets/profile.png',
        width: 1024,
        height: 1024,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.ogDescription,
    images: ['/assets/profile.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fredoka.variable} ${plusJakarta.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (location.pathname === '/' && (!location.hash || location.hash === '#home')) {
                document.documentElement.dataset.introEntry = 'pending';
                setTimeout(function () {
                  if (document.documentElement.dataset.introEntry === 'pending') {
                    document.documentElement.dataset.introEntry = 'expired';
                  }
                }, 10000);
              }
            `,
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Lewati ke konten utama</a>
        <ScrollEffects />
        {children}
        <ChatAssistant />
      </body>
    </html>
  );
}
