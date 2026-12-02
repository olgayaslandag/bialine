'use client';

import React from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  Ruler,
  Leaf,
  Wind,
  Flame,
  ShieldCheck,
  ArrowRight,
  Download,
  FileText,
  Building2,
  Home,
  Check,
  CheckCircle2,
  Landmark,
} from 'lucide-react';
import {
  FACADE_SOLUTIONS,
  LED_FACADE_SYSTEM,
  SPEC_MATRIX_ROWS,
} from '@/lib/bialine-data';
import { SafeImage } from '@/components/SafeImage';
import { useBialineUI } from '@/components/BialineUIContext';
import { QuoteFormSection } from '@/components/QuoteFormSection';

export default function SolutionsPage() {
  const { openDocModal } = useBialineUI();

  const decorative = FACADE_SOLUTIONS[0];
  const gridSolutions = [...FACADE_SOLUTIONS.slice(1), LED_FACADE_SYSTEM];

  return (
    <div className="flex flex-col w-full">
      {/* 1. SUB-PAGE HERO */}
      <section className="relative w-full bg-primary-container text-on-primary pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-container via-primary-container/95 to-primary-container/80 pointer-events-none" />
        <div className="relative max-w-[1380px] mx-auto px-6 lg:px-20 flex flex-col gap-6">
          <nav className="flex items-center gap-1.5 text-pale-steel text-[12px] font-semibold uppercase tracking-wider">
            <Link href="/" className="hover:text-pure-white transition-colors">
              Ana Sayfa
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Çözümlerimiz</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-secondary-container font-semibold">
              Cephe Sistem Çözümleri
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white/10 backdrop-blur-md self-start text-secondary-container text-[11px] font-bold uppercase tracking-widest">
                <Ruler className="w-3.5 h-3.5" />
                <span>Mühendislik & İmalat Standartları</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] lg:leading-[66px] font-bold tracking-[-0.03em] text-pure-white max-w-3xl text-balance">
                Yüksek Performanslı ve Mimari Cephe Sistemleri
              </h1>
              <p className="text-[16px] lg:text-[18px] leading-[28px] lg:leading-[30px] text-pale-steel max-w-2xl">
                Binaların dış kabuğuna estetik, yüksek ısı ve ses yalıtımı ile
                kalıcı strüktürel mukavemet katan entegre mühendislik
                çözümleri.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-4 bg-white/5 backdrop-blur-lg p-6 rounded-sm shadow-xl border border-white/10">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold text-pale-steel uppercase block">
                    ISI İLETKENLİĞİ
                  </span>
                  <span className="text-[22px] font-bold text-pure-white tabular-nums">
                    Ucw ≤ 1.1 W/m²K
                  </span>
                </div>
                <Leaf className="w-7 h-7 text-secondary-container" />
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold text-pale-steel uppercase block">
                    RÜZGAR DİRENCİ
                  </span>
                  <span className="text-[22px] font-bold text-pure-white tabular-nums">
                    2.4 kN/m² Statik
                  </span>
                </div>
                <Wind className="w-7 h-7 text-secondary-container" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-pale-steel uppercase block">
                    YANGIN TEPKİ
                  </span>
                  <span className="text-[22px] font-bold text-pure-white">
                    A1 & B1 Sınıfı
                  </span>
                </div>
                <Flame className="w-7 h-7 text-secondary-container" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FACADE SYSTEM CATEGORIES */}
      <section className="w-full bg-background py-20 lg:py-24" id="cozumler">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20 flex flex-col gap-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
                5 Temel Uzmanlık Alanı
              </span>
              <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface">
                Kapsamlı Cephe Çözüm Portföyümüz
              </h2>
            </div>
            <p className="text-[15px] leading-[24px] text-on-surface-variant max-w-md">
              Her biri bağımsız akredite laboratuvarlarca test edilmiş, Türkiye
              ve Avrupa standartlarına tam uyumlu bina dış kabuk sistemleri.
            </p>
          </div>

          <div className="flex flex-col gap-12">
            {/* Solution A: Featured Full-Width Card */}
            <div
              id={decorative.id}
              className="bg-surface-container-lowest rounded-sm overflow-hidden shadow-md border border-border-subtle grid grid-cols-1 lg:grid-cols-12 group transition-all duration-300 hover:shadow-xl items-stretch"
            >
              <div className="lg:col-span-6 relative h-[360px] lg:h-auto overflow-hidden bg-slate-surface">
                <SafeImage
                  src={decorative.image}
                  alt={decorative.title}
                  fallbackLabel={decorative.title}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-sm bg-primary-container/90 backdrop-blur-md text-secondary-container text-[11px] font-bold uppercase tracking-wider">
                  SİSTEM REF: {decorative.code}
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-sm bg-primary-container/90 backdrop-blur-md text-pure-white text-xs">
                  <span className="font-semibold">30 Dansite EPS/XPS Çekirdek</span>
                  <span className="text-pale-steel">Elastik Akrilik Zırh Kaplama</span>
                </div>
              </div>

              <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-secondary text-[11px] font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-[18px] h-[18px]" />
                    <span>Termal & Mimari Profilleme</span>
                  </div>
                  <h3 className="text-[30px] leading-[38px] font-bold text-on-surface">
                    Dekoratif Söve & Harpuşta Sistemleri
                  </h3>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">
                    {decorative.longDesc}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-surface-container-low p-4 rounded-sm">
                  {decorative.specs.map((sp) => (
                    <div key={sp.label} className="flex flex-col">
                      <span className="text-on-surface-variant text-[10px] font-bold uppercase">
                        {sp.label}
                      </span>
                      <span className="text-[16px] font-bold text-on-surface tabular-nums">
                        {sp.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Link
                    href={`/cozumler/${decorative.id}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-secondary hover:text-steel-accent transition-colors"
                  >
                    <span>Sistemi Detaylı İncele</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="text-outline-variant">·</span>
                  <Link
                    href="/profiller"
                    className="text-[13px] text-on-surface-variant hover:text-steel-accent underline"
                  >
                    146 Dekoratif Profil
                  </Link>
                  <span className="text-outline-variant">·</span>
                  <Link
                    href="#sartname-tablosu"
                    className="text-[13px] text-on-surface-variant hover:text-steel-accent underline"
                  >
                    Teknik Çizimler
                  </Link>
                </div>
              </div>
            </div>

            {/* 2x2 Grid for Solutions B, C, D, E */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {gridSolutions.map((sol) => (
                <div
                  key={sol.id}
                  id={sol.id}
                  className="bg-surface-container-lowest rounded-sm overflow-hidden shadow-md border border-border-subtle group flex flex-col justify-between transition-all duration-300 hover:shadow-xl"
                >
                  <div className="relative h-64 overflow-hidden bg-slate-surface">
                    <SafeImage
                      src={sol.image}
                      alt={sol.title}
                      fallbackLabel={sol.title}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-sm bg-primary-container/90 backdrop-blur-md text-secondary-container text-[11px] font-bold uppercase tracking-wider">
                      SİSTEM REF: {sol.code}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-secondary text-[11px] font-bold uppercase tracking-wider">
                        {sol.kicker}
                      </span>
                      <h3 className="text-[22px] leading-[30px] font-bold text-on-surface">
                        {sol.title}
                      </h3>
                      <p className="text-[15px] leading-[24px] text-on-surface-variant">
                        {sol.longDesc}
                      </p>
                    </div>

                    <div className="bg-surface-container-low p-3.5 rounded-sm grid grid-cols-3 gap-2 text-on-surface">
                      {sol.specs.map((sp) => (
                        <div key={sp.label}>
                          <span className="text-on-surface-variant text-[10px] font-bold uppercase block">
                            {sp.label}
                          </span>
                          <span className="font-bold text-xs sm:text-sm tabular-nums">
                            {sp.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-1 flex items-center justify-between border-t border-border-subtle">
                      <span className="text-[11px] font-bold text-on-surface-variant uppercase">
                        {sol.standard}
                      </span>
                      <Link
                        href={`/cozumler/${sol.id}`}
                        className="text-secondary font-semibold text-sm hover:underline flex items-center gap-1"
                      >
                        <span>Detaylı İncele</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL SPECIFICATIONS MATRIX */}
      <section
        className="w-full bg-slate-surface text-on-primary py-20 lg:py-24"
        id="sartname-tablosu"
      >
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-bold text-secondary-container uppercase tracking-widest">
                Mühendisler & Mimarlar İçin Teknik Veri Odası
              </span>
              <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-pure-white">
                Teknik Kesitler & Şartname Kütüphanesi
              </h2>
            </div>
            <p className="text-[13px] text-pale-steel max-w-md">
              BIM/Revit modelleri, DWG kesit detayları ve yangın performans
              sertifikalarını doğrudan projenize entegre edin.
            </p>
          </div>

          <div className="w-full overflow-x-auto bg-primary-container rounded-sm shadow-2xl border border-white/10">
            <table className="w-full text-left text-[13px] text-pale-steel border-collapse">
              <thead>
                <tr className="bg-white/10 text-pure-white text-[11px] font-bold uppercase tracking-wider">
                  <th className="py-4 px-6">Sistem Kodu & Tanım</th>
                  <th className="py-4 px-6">Malzeme Çekirdeği</th>
                  <th className="py-4 px-6">Yangın Dayanımı</th>
                  <th className="py-4 px-6">Isı İletim (U) Değeri</th>
                  <th className="py-4 px-6">Montaj Tipi</th>
                  <th className="py-4 px-6 text-right">Dosya Paketleri</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {SPEC_MATRIX_ROWS.map((row) => (
                  <tr
                    key={row.code}
                    className="hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="font-bold text-pure-white">{row.name}</div>
                      <div className="text-xs text-pale-steel/80">
                        {row.subtitle}
                      </div>
                    </td>
                    <td className="py-4 px-6">{row.core}</td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-2 py-0.5 rounded-sm text-xs font-semibold ${
                          row.isA1
                            ? 'bg-secondary-container text-on-secondary-container'
                            : 'bg-white/10 text-pure-white'
                        }`}
                      >
                        {row.fireClass}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-mono tabular-nums">
                      {row.uValue}
                    </td>
                    <td className="py-4 px-6">{row.mountType}</td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          openDocModal({
                            title: `${row.name} — DWG Kesit Detayları`,
                            code: row.code,
                            format: 'DWG',
                            summary: `${row.subtitle} için 1:5 ve 1:10 ölçekli AutoCAD kesit detayları, bağlantı ankraj ölçüleri ve kat birleşim çizimleri.`,
                            specs: [
                              `Çekirdek Yapısı: ${row.core}`,
                              `Yangın Sınıfı: ${row.fireClass}`,
                              `Ölçü & Modül: ${row.dimensions}`,
                              `Rüzgar Yükü Dayanımı: ${row.windResistance}`,
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-white/10 hover:bg-white/20 text-pure-white text-xs font-semibold transition-all mr-2"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>DWG Kesit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openDocModal({
                            title: `${row.name} — Teknik Şartname`,
                            code: row.code,
                            format: 'ŞARTNAME',
                            summary: `${row.name} sistemi için ihale dosyasına doğrudan eklenebilir teknik malzeme ve uygulama şartnamesi.`,
                            specs: [
                              `Montaj Sistemi: ${row.mountType}`,
                              `Isıl Performans: ${row.uValue}`,
                              `Yangın Tepki Sınıfı: ${row.fireClass}`,
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-secondary hover:bg-steel-accent text-pure-white text-xs font-semibold transition-all"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Şartname</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-pale-steel">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-secondary-container" />
              <span>
                Tüm teknik föyler TSE, CE ve EN 13830 normlarına uygun
                hazırlanmıştır.
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                openDocModal({
                  title: 'Toplu CAD / BIM Arşivi (Tüm Sistemler)',
                  code: 'BL-BIM-2025',
                  format: 'BIM/CAD ARŞİV',
                  summary:
                    'Tüm Bialine cephe sistemleri için DWG kesitleri, Revit family dosyaları ve ihale şartnamelerini içeren toplu teknik paket.',
                })
              }
              className="hover:text-pure-white underline font-semibold"
            >
              Toplu CAD / BIM Arşivi İndir (148 MB Paket)
            </button>
          </div>
        </div>
      </section>

      {/* 4. TYPOLOGY SELECTION GUIDE */}
      <section className="w-full bg-surface-container-low py-20 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20 flex flex-col gap-14">
          <div className="flex flex-col gap-1.5 text-center items-center max-w-2xl mx-auto">
            <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
              Projelendirme Rehberi
            </span>
            <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface">
              Hangi Yapı Tipi İçin Hangi Cephe?
            </h2>
            <p className="text-[15px] leading-[24px] text-on-surface-variant">
              Mimarınızın vizyonuna ve statik gereksinimlere en uygun kabuk
              sistemini belirlemenize yardımcı olacak uzman seçim matrisi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Building2,
                title: 'Rezidans & Konut',
                desc: 'Yüksek katlı yaşam alanlarında enerji verimliliği ve hafif cephe yükü önceliklidir.',
                bullets: [
                  'Dekoratif Kat Silmeleri & Söve',
                  'Alüminyum Kompozit Parapetler',
                  'Konfor Camlı Fransız Balkonlar',
                ],
                footer: "Isı Tasarruf Puanı: %45'e kadar",
              },
              {
                icon: Building2,
                title: 'Plaza & Ticari',
                desc: 'Prestij, doğal gün ışığı alımı ve minimum dış cephe bakım maliyeti hedeflenir.',
                bullets: [
                  'Silikon Giydirme Cam Cephe',
                  'Geniş Açıklıklı Kompozit Kasetler',
                  'Gizli LED Lineer Hatlar',
                ],
                footer: 'Akustik Konfor: 42 dB İzolasyon',
              },
              {
                icon: Home,
                title: 'Villa & Malikaneler',
                desc: 'Özel mimari detaylar, doğal taş hissi ve kişiselleştirilmiş zengin kabuk dokusu.',
                bullets: [
                  'Özel Kesim Harpuşta & Taç Söveler',
                  'Mekanik Seramik/Porselen Giydirme',
                  'Gece Aydınlatmalı Kat Silmeleri',
                ],
                footer: 'Estetik Çeşitlilik: Sınırsız Form',
              },
              {
                icon: Landmark,
                title: 'Restorasyon & Yenileme',
                desc: 'Eski yapıya statik ağırlık vermeden orijinal silme ve korniş detaylarının yeniden üretimi.',
                bullets: [
                  'Hafifletilmiş EPS/XPS Röprodüksiyon',
                  'Çatlamayan Zırh Kaplama',
                  'Sıfır Statik Taşıyıcı Yükü',
                ],
                footer: 'Ağırlık Avantajı: Betona Göre 1/15',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-surface-container-lowest p-6 rounded-sm shadow-sm border border-border-subtle flex flex-col justify-between gap-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col gap-4">
                    <div className="w-12 h-12 rounded-sm bg-surface-container-highest flex items-center justify-center text-secondary">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-[18px] font-bold text-on-surface">
                        {item.title}
                      </h3>
                      <p className="text-[13px] leading-[20px] text-on-surface-variant pt-1">
                        {item.desc}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5 pt-1">
                      <div className="text-xs font-semibold text-on-surface">
                        Önerilen Kombinasyon:
                      </div>
                      <ul className="text-xs text-on-surface-variant flex flex-col gap-1.5">
                        {item.bullets.map((b) => (
                          <li key={b} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-surface-container text-xs text-secondary font-semibold tabular-nums">
                    {item.footer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CTA & STATIC/THERMAL REPORT FORM */}
      <section
        className="w-full bg-surface-container-lowest py-20 lg:py-24"
        id="teklif-al"
      >
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="bg-primary-container text-on-primary rounded-sm p-8 lg:p-14 shadow-2xl relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 text-secondary-container text-[11px] font-bold uppercase tracking-widest">
                  <Ruler className="w-4 h-4" />
                  <span>Ücretsiz Statik Ön Değerlendirme</span>
                </div>
                <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-pure-white leading-tight text-balance">
                  Projenizin Statik ve Isı Raporunu Birlikte Hazırlayalım
                </h2>
                <p className="text-[15px] leading-[24px] text-pale-steel">
                  Mimari projenizi veya cephe metrajınızı iletin; mühendislik
                  ekibimiz rüzgar yükü hesapları, U-değeri analizi ve en
                  optimize malzeme listesini 48 saat içinde sunsun.
                </p>
                <div className="flex flex-col gap-2.5 pt-2 text-sm text-pale-steel">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary-container shrink-0" />
                    <span>AutoCAD, Revit veya PDF mimari pafta desteği</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary-container shrink-0" />
                    <span>Projenize özel numune profilleme ve 1:1 kesit numunesi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary-container shrink-0" />
                    <span>Fabrikadan şantiyeye doğrudan lojistik ve montaj süpervizörlüğü</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 bg-surface-container-lowest text-on-surface p-6 lg:p-8 rounded-sm shadow-xl">
                <QuoteFormSection variant="solutions" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
