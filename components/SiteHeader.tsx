'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Phone,
  Instagram,
  Youtube,
  Linkedin,
  Facebook,
} from 'lucide-react';
import { BialineLogo } from './BialineLogo';
import { useBialineUI } from './BialineUIContext';
import { cn } from '@/lib/utils';

const SOLUTION_DROPDOWN = [
  { label: 'Dekoratif Cephe Sistemleri', href: '/cozumler/dekoratif' },
  { label: 'Alüminyum Cephe Sistemleri', href: '/cozumler/aluminyum' },
  { label: 'Silikon Cam Cephe Sistemleri', href: '/cozumler/silikon-cam' },
  { label: 'Seramik Cephe Sistemleri', href: '/cozumler/seramik' },
  { label: 'Cephe Aydınlatma & LED Profilleri', href: '/cozumler/led-profiller' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { openSearch } = useBialineUI();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isProductsPage =
    pathname?.startsWith('/profiller') ||
    pathname?.startsWith('/urunler') ||
    pathname?.startsWith('/katalog');

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname?.startsWith(path);
  };

  return (
    <>
      <header
        className={cn(
          'top-0 left-0 right-0 z-40 border-b border-white/10 transition-colors',
          isProductsPage
            ? 'relative bg-[#0b1120] text-white'
            : 'absolute bg-primary-container/30 md:bg-transparent backdrop-blur-md'
        )}
      >
        <div className="h-14 lg:h-16 max-w-[1380px] mx-auto px-6 lg:px-20 flex items-center justify-between gap-8">
          <Link
            href="/"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container rounded"
          >
            <BialineLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            <Link
              href="/hakkimizda"
              className={cn(
                'text-[14px] font-semibold tracking-[0.03em] border-t-2 pt-1 whitespace-nowrap shrink-0 transition-colors',
                isActive('/hakkimizda')
                  ? 'text-white font-bold border-secondary-container'
                  : 'text-white/80 hover:text-white border-transparent hover:border-white/50'
              )}
            >
              Hakkımızda
            </Link>

            <div className="relative group">
              <Link
                href="/cozumler"
                className={cn(
                  'flex items-center gap-1 text-[14px] font-semibold tracking-[0.03em] border-t-2 pt-1 whitespace-nowrap shrink-0 transition-colors',
                  isActive('/cozumler')
                    ? 'text-white font-bold border-secondary-container'
                    : 'text-white/80 hover:text-white border-transparent hover:border-white/50'
                )}
              >
                <span>Çözümler</span>
                <ChevronDown className="w-4 h-4 text-white/60 group-hover:rotate-180 transition-transform duration-200" />
              </Link>
              <div className="absolute left-0 top-full pt-3 hidden group-hover:block w-64">
                <div className="bg-[#0b1320]/95 backdrop-blur-xl border border-white/15 rounded-sm shadow-2xl py-2 flex flex-col">
                  {SOLUTION_DROPDOWN.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="px-4 py-2.5 text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-secondary-container flex items-center justify-between transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/profiller"
              className={cn(
                'text-[14px] font-semibold tracking-[0.03em] border-t-2 pt-1 whitespace-nowrap shrink-0 transition-colors',
                isActive('/profiller')
                  ? 'text-white font-bold border-secondary-container'
                  : 'text-white/80 hover:text-white border-transparent hover:border-white/50'
              )}
            >
              Profiller
            </Link>

            <Link
              href="/referanslar"
              className={cn(
                'text-[14px] font-semibold tracking-[0.03em] border-t-2 pt-1 whitespace-nowrap shrink-0 transition-colors',
                isActive('/referanslar')
                  ? 'text-white font-bold border-secondary-container'
                  : 'text-white/80 hover:text-white border-transparent hover:border-white/50'
              )}
            >
              Projeler
            </Link>

            <Link
              href="/iletisim"
              className={cn(
                'text-[14px] font-semibold tracking-[0.03em] border-t-2 pt-1 whitespace-nowrap shrink-0 transition-colors',
                isActive('/iletisim')
                  ? 'text-white font-bold border-secondary-container'
                  : 'text-white/80 hover:text-white border-transparent hover:border-white/50'
              )}
            >
              İletişim
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              title="Ara (Ctrl+K)"
              aria-label="Site içi arama"
              className="w-10 h-10 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              href="/iletisim#teklif-al"
              className="hidden sm:inline-flex items-center justify-center h-9 px-4 bg-transparent hover:bg-white/10 text-white border border-white/80 text-[12px] tracking-[0.06em] font-semibold rounded-sm transition-all whitespace-nowrap shrink-0"
            >
              Teklif Al
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Menüyü aç"
              className="lg:hidden w-10 h-10 rounded-md flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-primary-container/80 backdrop-blur-md lg:hidden flex justify-end"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-80 max-w-full h-full bg-[#0b1320] text-white border-l border-white/10 p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <BialineLogo className="h-7" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Menüyü kapat"
                    className="w-10 h-10 rounded-md flex items-center justify-center text-pale-steel hover:text-white hover:bg-white/10"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {[
                    { label: 'Hakkımızda', href: '/hakkimizda' },
                    { label: 'Çözümler', href: '/cozumler' },
                    { label: 'Profiller', href: '/profiller' },
                    { label: 'Projeler', href: '/referanslar' },
                    { label: 'İletişim', href: '/iletisim' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'py-3 px-3 rounded-md text-sm font-semibold flex items-center justify-between transition-colors',
                        isActive(item.href)
                          ? 'bg-secondary/25 text-secondary-container'
                          : 'text-white/85 hover:bg-white/5 hover:text-white'
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 opacity-70" />
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-5">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-secondary-container block">
                    Hakkımızda
                  </span>
                  <p className="text-xs leading-relaxed text-pale-steel">
                    2005&apos;ten bu yana dekoratif söve, alüminyum kompozit ve
                    strüktürel cam cephe çözümlerinde yerli üretim ve
                    mühendislik gücüyle yapılara kalıcı kimlik kazandırıyoruz.
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href="https://www.instagram.com/bialinecephesistemleri/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Bialine Instagram"
                    className="w-11 h-11 rounded-md border border-white/15 bg-white/5 hover:bg-white/15 hover:border-secondary-container/60 text-pale-steel hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-[18px] h-[18px]" />
                  </a>
                  <a
                    href="https://www.youtube.com/channel/UCqJ1O3xVGI8tQoCrfNPJ8Rw"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Bialine YouTube"
                    className="w-11 h-11 rounded-md border border-white/15 bg-white/5 hover:bg-white/15 hover:border-secondary-container/60 text-pale-steel hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Youtube className="w-[18px] h-[18px]" />
                  </a>
                  <a
                    href="https://www.facebook.com/bialinecephesistemleri/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Bialine Facebook"
                    className="w-11 h-11 rounded-md border border-white/15 bg-white/5 hover:bg-white/15 hover:border-secondary-container/60 text-pale-steel hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Facebook className="w-[18px] h-[18px]" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/bialine/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Bialine LinkedIn"
                    className="w-11 h-11 rounded-md border border-white/15 bg-white/5 hover:bg-white/15 hover:border-secondary-container/60 text-pale-steel hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Linkedin className="w-[18px] h-[18px]" />
                  </a>
                </div>

                <div className="space-y-2.5">
                  <Link
                    href="/iletisim#teklif-al"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full h-11 rounded-md bg-secondary hover:bg-steel-accent text-white font-semibold text-sm flex items-center justify-center transition-colors"
                  >
                    Ücretsiz Teklif & Numune Al
                  </Link>
                  <a
                    href="tel:+902125851600"
                    className="w-full h-11 rounded-md border border-white/15 text-pale-steel hover:text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-secondary-container" />
                    <span>+90 212 585 16 00</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
