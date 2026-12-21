import { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { BialineUIProvider } from '@/components/BialineUIContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://bialine.com'),
  title: 'Bialine Dış Cephe Sistemleri | Dekoratif Söve & Anahtar Teslim Cephe',
  description:
    'Bialine, dış cephe çözümleri, dekoratif söve, kat silmesi, alüminyum kompozit, silikon giydirme cam ve porselen seramik uygulamalarında 15+ yıl uzmanlık sunar.',
  keywords: [
    'dış cephe',
    'dış cephe kaplama',
    'dış cephe çözümleri',
    'dekoratif söve',
    'söve imalatı',
    'kat silmesi',
    'alüminyum kompozit cephe',
    'silikon giydirme cam cephe',
    'porselen seramik cephe',
    'Bialine cephe',
  ],
  authors: [{ name: 'Bialine Cephe Mühendisliği', url: 'https://bialine.com' }],
  creator: 'Bialine',
  publisher: 'Bialine Cephe Sistem Çözümleri',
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
  verification: {
    google: 'google-site-verification-bialine-placeholder-code',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://bialine.com',
    siteName: 'Bialine Cephe Sistem Çözümleri',
    title: 'Bialine Dış Cephe Sistemleri | Dekoratif Söve & Mimari Çözümler',
    description:
      'Yüksek kaliteli dış cephe kaplama, dekoratif söve, kat silmesi, alüminyum ve cam cephe sistemleri için Bialine mühendislik ve uygulama güvencesi.',
    images: [
      {
        url: 'https://bialine.com/wp-content/uploads/2020/08/bialine-beyaz-transparan.png',
        width: 1200,
        height: 630,
        alt: 'Bialine Dış Cephe Sistem Çözümleri',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bialine Dış Cephe Sistemleri | Dekoratif Söve & Mimari Çözümler',
    description:
      'Yüksek kaliteli dış cephe kaplama, dekoratif söve, kat silmesi, alüminyum ve cam cephe sistemleri için Bialine mühendislik ve uygulama güvencesi.',
    images: ['https://bialine.com/wp-content/uploads/2020/08/bialine-beyaz-transparan.png'],
  },
  alternates: {
    canonical: 'https://bialine.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="tr"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Google Analytics & Search Console Integration Scripts */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-BIALINEGA0"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-BIALINEGA0', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />

        {/* Schema.org Structured Data (Organization & LocalBusiness for "dış cephe" dominance) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Bialine Cephe Sistem Çözümleri',
              image: 'https://bialine.com/wp-content/uploads/2020/08/bialine-beyaz-transparan.png',
              '@id': 'https://bialine.com',
              url: 'https://bialine.com',
              telephone: '+902125851600',
              priceRange: '$$$',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Mehmetçik Sk. Kat Plaza No:1/1 Kat: 4 D: 402',
                addressLocality: 'Bahçelievler',
                addressRegion: 'İstanbul',
                postalCode: '34180',
                addressCountry: 'TR',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 41.0028,
                longitude: 28.8624,
              },
              openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: [
                  'Monday',
                  'Tuesday',
                  'Wednesday',
                  'Thursday',
                  'Friday',
                ],
                opens: '08:30',
                closes: '18:30',
              },
              sameAs: [
                'https://www.instagram.com/bialine',
                'https://www.youtube.com/channel/UCqJ1O3xVGI8tQoCrfNPJ8Rw',
                'https://www.facebook.com/bialine',
                'https://www.linkedin.com/company/bialine',
              ],
              description:
                'Bialine; dış cephe sistemleri, dekoratif söve, kat silmesi, alüminyum kompozit, silikon giydirme cam ve porselen seramik cephe uygulamalarında anahtar teslim mühendislik sunar.',
            }),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface antialiased min-h-screen flex flex-col"
      >
        <BialineUIProvider>
          <SiteHeader />
          <main className="w-full flex-1 bg-surface">{children}</main>
          <SiteFooter />
        </BialineUIProvider>
      </body>
    </html>
  );
}
