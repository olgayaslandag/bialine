'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Smartphone, Mail } from 'lucide-react';
import { BialineLogo } from './BialineLogo';
import { useBialineUI } from './BialineUIContext';

export function SiteFooter() {
  const { openDocModal, openLegalModal } = useBialineUI();

  return (
    <footer className="w-full bg-primary-container text-on-primary border-t border-slate-surface">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-20 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 w-fit">
              <BialineLogo className="h-8" />
            </Link>
            <p className="text-[15px] leading-relaxed text-pale-steel max-w-sm">
              Yapıya Değer, Cepheye Kimlik. Kalıcı mimari ve dekoratif cephe
              çözümleri ile estetik ve mühendisliği buluşturuyoruz.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] font-bold tracking-widest text-pale-steel uppercase">
              <span>ISO 9001:2015</span>
              <span className="text-white/25">·</span>
              <span>CE CERTIFIED</span>
              <span className="text-white/25">·</span>
              <span>EN 13830</span>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-pure-white">
              Kurumsal
            </h4>
            <ul className="flex flex-col gap-2 text-[13px] text-pale-steel">
              <li>
                <Link
                  href="/hakkimizda"
                  className="hover:text-pure-white transition-colors"
                >
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link
                  href="/cozumler"
                  className="hover:text-pure-white transition-colors"
                >
                  Cephe Sistem Çözümleri
                </Link>
              </li>
              <li>
                <Link
                  href="/referanslar"
                  className="hover:text-pure-white transition-colors"
                >
                  Referanslar
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openDocModal({
                      title: 'Bialine Söve ve Cephe Sistemleri Kataloğu 2025',
                      code: 'BL-KAT-2025',
                      format: 'PDF',
                      summary:
                        "180'den fazla tescilli dekoratif söve, kat silmesi, payanda profili ve teknik montaj detay çizimlerini içeren 2025 yılı teknik kataloğu.",
                    })
                  }
                  className="hover:text-pure-white transition-colors text-left"
                >
                  Katalog 2025
                </button>
              </li>
              <li>
                <Link
                  href="/iletisim"
                  className="hover:text-pure-white transition-colors"
                >
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-pure-white">
              Çözümlerimiz
            </h4>
            <ul className="flex flex-col gap-2 text-[13px] text-pale-steel">
              <li>
                <Link
                  href="/cozumler/dekoratif"
                  className="hover:text-pure-white transition-colors"
                >
                  Dekoratif Cephe Sistemleri
                </Link>
              </li>
              <li>
                <Link
                  href="/cozumler/aluminyum"
                  className="hover:text-pure-white transition-colors"
                >
                  Alüminyum Cephe Sistemleri
                </Link>
              </li>
              <li>
                <Link
                  href="/cozumler/silikon-cam"
                  className="hover:text-pure-white transition-colors"
                >
                  Silikon Cam Cephe Sistemleri
                </Link>
              </li>
              <li>
                <Link
                  href="/cozumler/seramik"
                  className="hover:text-pure-white transition-colors"
                >
                  Seramik Cephe Sistemleri
                </Link>
              </li>
              <li>
                <Link
                  href="/profiller"
                  className="hover:text-pure-white transition-colors"
                >
                  Uygulanan Söve &amp; Harpuşta Profilleri (146 Kesit)
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-pure-white">
              İletişim Detayları
            </h4>
            <ul className="flex flex-col gap-2.5 text-[13px] text-pale-steel">
              <li className="flex items-start gap-2">
                <MapPin className="w-[18px] h-[18px] text-steel-accent shrink-0 mt-0.5" />
                <span>Bahçelievler / İstanbul, Türkiye</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-[18px] h-[18px] text-steel-accent shrink-0" />
                <a
                  href="tel:+902125851600"
                  className="hover:text-pure-white transition-colors tabular-nums"
                >
                  +90 212 585 16 00
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Smartphone className="w-[18px] h-[18px] text-steel-accent shrink-0" />
                <a
                  href="tel:+905382713298"
                  className="hover:text-pure-white transition-colors tabular-nums"
                >
                  +90 538 271 32 98
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-[18px] h-[18px] text-steel-accent shrink-0" />
                <a
                  href="mailto:info@bialine.com"
                  className="hover:text-pure-white transition-colors"
                >
                  info@bialine.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-pale-steel">
          <p>© 2025 Bialine - Cephe Sistem Çözümleri. Tüm hakları saklıdır.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => openLegalModal('gizlilik')}
              className="hover:text-pure-white transition-colors"
            >
              Gizlilik Politikası
            </button>
            <button
              type="button"
              onClick={() => openLegalModal('kullanim')}
              className="hover:text-pure-white transition-colors"
            >
              Kullanım Koşulları
            </button>
            <button
              type="button"
              onClick={() => openLegalModal('kvkk')}
              className="hover:text-pure-white transition-colors"
            >
              KVKK Aydınlatma
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
