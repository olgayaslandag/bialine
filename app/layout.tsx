import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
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
  title: 'Bialine Cephe Sistem Çözümleri | Mimari & Dekoratif Cephe',
  description:
    'Dekoratif söve, alüminyum kompozit, silikon giydirme cam ve porselen seramik cephe sistemlerinde mühendislik ve üretim çözümleri.',
  openGraph: {
    title: 'Bialine Cephe Sistem Çözümleri',
    description:
      'Dekoratif söve, alüminyum kompozit, silikon giydirme cam ve porselen seramik cephe sistemlerinde mühendislik ve üretim çözümleri.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bialine Cephe Sistem Çözümleri',
    description:
      'Dekoratif söve, alüminyum kompozit, silikon giydirme cam ve porselen seramik cephe sistemlerinde mühendislik ve üretim çözümleri.',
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
