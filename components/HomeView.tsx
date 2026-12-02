'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ShieldCheck,
  Download,
  Wrench,
  Cpu,
  Thermometer,
  Phone,
  ArrowUpRight,
  Play,
  PlayCircle,
  MapPin,
  Mail,
  X,
  ExternalLink,
  CheckCircle2,
  BookOpen,
  ChevronDown,
} from 'lucide-react';
import {
  HERO_IMAGES,
  FACADE_SOLUTIONS,
  TECHNICAL_ARTICLES,
  VIDEO_SHOWCASES,
  TechnicalArticle,
  VideoShowcase,
} from '@/lib/bialine-data';
import heroFacadeBanner from '@/src/assets/images/hero_facade_banner_1796252912404.jpg';
import { SafeImage } from './SafeImage';
import { useBialineUI } from './BialineUIContext';
import { QuoteFormSection } from './QuoteFormSection';
import { BeforeAfterSection } from './BeforeAfterSection';

export function HomeView() {
  const { openDocModal } = useBialineUI();
  const [activeArticle, setActiveArticle] = useState<TechnicalArticle | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoShowcase | null>(null);

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO SECTION (FULLSCREEN) */}
      <section className="relative w-full min-h-[100svh] flex flex-col justify-between bg-[#0a111e] text-on-primary overflow-hidden">
        <Image
          src={heroFacadeBanner}
          alt="Bialine dekoratif cephe, söve, kat silmesi ve gizli LED aydınlatma uygulaması — İstanbul"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:object-right pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070d18]/92 via-[#0a1424]/70 to-[#0a1424]/25" />
        <div className="relative w-full max-w-[1380px] mx-auto px-6 lg:px-20 pt-24 pb-12 lg:pt-28 lg:pb-16 flex-1 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center py-6 max-w-4xl z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white/10 border border-white/15 w-fit backdrop-blur-md mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-secondary-container" />
              <span className="text-[11px] font-bold tracking-widest text-pale-steel uppercase">
                Bialine Cephe Mühendisliği · 2025
              </span>
            </div>

            <div className="flex flex-col gap-2 mb-8 md:mb-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] lg:leading-[68px] font-bold text-white tracking-[-0.03em] text-balance">
                Yapıya Değer,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-pale-steel to-secondary-container">
                  Cepheye Kimlik.
                </span>
              </h1>
              <p className="text-xl sm:text-2xl lg:text-[30px] lg:leading-[38px] text-white/90 font-medium tracking-tight">
                Dekoratif Çözümler,{' '}
                <span className="text-secondary-container font-normal">
                  Kalıcı İzler.
                </span>
              </p>
            </div>

            <p className="hidden md:block text-[16px] lg:text-[18px] leading-[28px] lg:leading-[30px] text-slate-300 max-w-2xl mb-10">
              Kurulduğumuz günden bu yana, dekoratif yapı sistemleri alanında
              kaliteye, güvene ve estetiğe odaklanan bir anlayışla yol
              alıyoruz. Usta işçilik, modern üretim teknikleri ve özgün
              tasarımlar ile uzun ömürlü cephe çözümleri sunuyoruz.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                href="#teklif-al"
                className="inline-flex items-center gap-2 h-12 px-8 bg-secondary hover:bg-steel-accent text-pure-white text-[14px] font-semibold tracking-[0.03em] rounded-sm transition-colors shadow-lg shadow-secondary/30 whitespace-nowrap"
              >
                <span>Projeleri Keşfedin & Teklif Alın</span>
                <ArrowRight className="w-[18px] h-[18px]" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[11px] font-bold tracking-widest text-slate-300 uppercase">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-secondary-container" />
                ISO 9001:2015
              </span>
              <span className="opacity-40" aria-hidden="true">
                |
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-secondary-container" />
                EN 13830 STANDARDI
              </span>
              <span className="opacity-40" aria-hidden="true">
                |
              </span>
              <span className="text-white">İSTANBUL / MERKEZ</span>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 max-w-[1380px] w-full mx-auto px-6 lg:px-20 pb-6 flex justify-start">
          <a
            href="#metrikler"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-pale-steel hover:text-white transition-colors"
          >
            <span>Çözümleri Keşfet</span>
            <ChevronDown className="w-4 h-4 text-secondary-container" />
          </a>
        </div>
      </section>

      {/* 2. METRICS STRIP */}
      <section
        id="metrikler"
        className="w-full bg-[#070d18] text-white border-t border-white/10 py-10"
      >
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-[24px] font-bold text-white tracking-tight leading-none tabular-nums">
                +15 Yıl
              </span>
              <span className="text-[11px] tracking-wider uppercase text-pale-steel font-medium">
                Sektörel Mühendislik Deneyimi
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[24px] font-bold text-white tracking-tight leading-none tabular-nums">
                500+
              </span>
              <span className="text-[11px] tracking-wider uppercase text-pale-steel font-medium">
                Tamamlanan Prestijli Proje
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[24px] font-bold text-white tracking-tight leading-none tabular-nums">
                %100
              </span>
              <span className="text-[11px] tracking-wider uppercase text-pale-steel font-medium">
                Yerli İleri Üretim Kalitesi
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[24px] font-bold text-white tracking-tight leading-none tabular-nums">
                0.035
              </span>
              <span className="text-[11px] tracking-wider uppercase text-pale-steel font-medium">
                W/mK Isı İletim Performansı
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FACADE SOLUTIONS 4-GRID */}
      <section className="w-full py-20 lg:py-24 bg-canvas-light" id="cozumler">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                Cephe Sistem Çözümleri
              </span>
              <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold tracking-[-0.02em] text-on-surface text-balance">
                Her Yapıya Özgün Karakter & İleri Mimari
              </h2>
              <p className="text-[15px] leading-[24px] text-on-surface-variant">
                Bialine bünyesinde geliştirilen cephe kabuğu çözümleri; rüzgar
                yükü direnci, yangın performansı ve üstün yalıtım
                kabiliyetleriyle binalara zamansız bir estetik kazandırır.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() =>
                  openDocModal({
                    title: 'Tüm Cephe Sistemleri Çözüm Kataloğu (PDF)',
                    code: 'BL-ALL-2025',
                    format: 'PDF',
                    summary:
                      'Dekoratif Söve, Alüminyum Kompozit, Silikon Giydirme Cam ve Porselen Seramik cephe sistemlerine ait özet şartname ve detay paketi.',
                  })
                }
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-steel-accent hover:underline whitespace-nowrap"
              >
                <span>Tüm Çözüm Kataloğu (PDF)</span>
                <Download className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACADE_SOLUTIONS.map((sol) => (
              <div
                key={sol.id}
                className="group flex flex-col bg-pure-white rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-border-subtle"
              >
                <div className="relative h-64 w-full overflow-hidden bg-slate-surface">
                  <SafeImage
                    src={sol.image}
                    alt={sol.title}
                    fallbackLabel={sol.title}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 bg-primary-container/90 backdrop-blur-md rounded-sm text-[11px] font-bold text-pure-white uppercase tracking-wider">
                      {sol.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[11px] font-bold text-pale-steel uppercase tracking-widest block">
                      {sol.kicker}
                    </span>
                    <h3 className="text-[22px] leading-[30px] text-pure-white font-bold">
                      {sol.title}
                    </h3>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <p className="text-[13px] leading-[20px] text-on-surface-variant">
                    {sol.shortDesc}
                  </p>
                  <Link
                    href={`/cozumler/${sol.id}`}
                    className="inline-flex items-center justify-between pt-3 text-steel-accent text-[14px] font-semibold group-hover:translate-x-1 transition-transform border-t border-border-subtle"
                  >
                    <span>Detaylı İncele</span>
                    <ArrowRight className="w-[18px] h-[18px]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. NEDEN BIALINE? */}
      <section className="w-full py-20 lg:py-24 bg-pure-white">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 relative">
              <div className="relative z-10 w-full h-[360px] lg:h-full lg:min-h-[480px] rounded-sm overflow-hidden shadow-xl bg-slate-surface">
                <SafeImage
                  src={HERO_IMAGES.villaShowcase}
                  alt="Bialine dekoratif cephe villa uygulaması"
                  fallbackLabel="Neoklasik Villa Cephe Uygulaması"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center gap-6">
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                  Neden Bialine?
                </span>
                <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold tracking-[-0.02em] text-on-surface text-balance">
                  &ldquo;Her bina, bir karakter taşır; biz bu karakteri dış
                  cephede görünür kılmayı görev biliyoruz.&rdquo;
                </h2>
              </div>

              <p className="text-[15px] leading-relaxed text-on-surface-variant">
                Kurulduğumuz ilk günden bugüne, yapıların sadece dış kabuğunu
                inşa etmiyoruz; mimarların vizyonunu sahada gerçeğe
                dönüştürüyor, mühendislik standartlarını tavizsiz koruyoruz.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-sm bg-surface-container flex items-center justify-center text-steel-accent shrink-0">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[18px] leading-[26px] text-on-surface font-bold">
                      Usta İşçilik
                    </h4>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant mt-1">
                      Yılların saha tecrübesine sahip usta ekiplerimizle kusursuz
                      köşe birleşimleri ve sıfır derz hatası.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-sm bg-surface-container flex items-center justify-center text-steel-accent shrink-0">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[18px] leading-[26px] text-on-surface font-bold">
                      Modern Üretim
                    </h4>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant mt-1">
                      Gelişmiş CNC tezgahları ve patentli mineral harç püskürtme
                      teknolojisiyle mikron hassasiyeti.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-sm bg-surface-container flex items-center justify-center text-steel-accent shrink-0">
                    <Thermometer className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[18px] leading-[26px] text-on-surface font-bold">
                      Üstün İklim Dayanımı
                    </h4>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant mt-1">
                      Ani ısı farklarına, yoğun don döngülerine ve UV ışınlarına
                      karşı çatlamayan esnek dış katman.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-sm bg-surface-container flex items-center justify-center text-steel-accent shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[18px] leading-[26px] text-on-surface font-bold">
                      Güvenilir Montaj
                    </h4>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant mt-1">
                      Şantiyede zamanında teslim, mühendis onaylı statik ankraj
                      hesaplamaları ve proje takibi.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="tel:+902125851600"
                  className="inline-flex items-center gap-3 text-[14px] font-semibold text-on-surface hover:text-steel-accent transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-slate-surface text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span>
                    Teknik Danışmanlık ve Şantiye Keşfi İçin:{' '}
                    <strong className="tabular-nums">+90 212 585 16 00</strong>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.5 BEFORE / AFTER FACADE TRANSFORMATION SHOWCASE */}
      <BeforeAfterSection />

      {/* 5. TECHNICAL BLOG & APPLICATION NOTES */}
      <section
        className="w-full py-20 lg:py-24 bg-surface-container-low"
        id="teknik-rehber"
      >
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                Mühendislik & Uygulama Notları
              </span>
              <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold tracking-[-0.02em] text-on-surface text-balance">
                Bialine’dan Boya ve Dekorasyona Dair Her Şey
              </h2>
              <p className="text-[15px] leading-[24px] text-on-surface-variant">
                Uygulamada sıklıkla karşılaşılan drenaj, sızdırmazlık ve
                aydınlatma detaylarına dair uzman teknik kılavuzlar.
              </p>
            </div>
            <Link
              href="/cozumler#sartname-tablosu"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-on-surface hover:text-steel-accent transition-colors whitespace-nowrap"
            >
              <span>Tüm Teknik Makaleler</span>
              <ArrowRight className="w-[18px] h-[18px]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TECHNICAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="group cursor-pointer flex flex-col bg-pure-white rounded-sm shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-border-subtle"
              >
                <div className="relative h-48 w-full bg-slate-surface overflow-hidden">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    fallbackLabel={article.title}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 bg-primary-container/85 backdrop-blur-md px-2 py-0.5 rounded-sm text-white font-mono text-[10px]">
                    {article.code}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                      {article.kicker} · {article.readTime}
                    </span>
                    <h3 className="text-[18px] leading-[24px] text-on-surface font-bold group-hover:text-steel-accent transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant line-clamp-3">
                      {article.summary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-[11px] font-bold tracking-wider text-on-surface-variant">
                    <span>{article.footerTag}</span>
                    <ArrowUpRight className="w-4 h-4 text-steel-accent" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEDIA & SITE SHOWCASE VIDEOS */}
      <section
        className="w-full py-20 lg:py-24 bg-canvas-light border-t border-border-subtle"
        id="videolar"
      >
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                Bialine Medya & Şantiye Vitrini
              </span>
              <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold tracking-[-0.02em] text-on-surface text-balance">
                Üretimden Sahaya: Cephe ve Söve Uygulama Videolarımız
              </h2>
              <p className="text-[15px] leading-[24px] text-on-surface-variant">
                Fabrika imalat süreçlerimizden prestijli şantiyelerdeki hassas
                montaj aşamalarına kadar en güncel video içeriklerimizi YouTube
                kanalımızdan izleyin.
              </p>
            </div>
            <div>
              <a
                href="https://www.youtube.com/channel/UCqJ1O3xVGI8tQoCrfNPJ8Rw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 h-11 px-5 bg-pure-white hover:bg-surface border border-border-subtle text-on-surface text-[14px] font-semibold rounded-sm transition-all shadow-sm hover:shadow-md group whitespace-nowrap"
              >
                <span className="w-6 h-6 rounded bg-error text-pure-white flex items-center justify-center shrink-0">
                  <Play className="w-3.5 h-3.5 fill-current" />
                </span>
                <span>YouTube Kanalımızı Ziyaret Edin</span>
                <ArrowRight className="w-[18px] h-[18px] text-on-surface-variant group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VIDEO_SHOWCASES.map((video) => (
              <div
                key={video.id}
                className="group flex flex-col bg-pure-white rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-border-subtle"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="relative h-64 w-full overflow-hidden bg-slate-surface text-left"
                >
                  <SafeImage
                    src={video.image}
                    alt={video.title}
                    fallbackLabel={video.title}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/25 transition-colors flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-pure-white/95 text-steel-accent flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 bg-primary-container/90 backdrop-blur-md rounded-sm text-[11px] font-bold text-pure-white uppercase tracking-wider">
                      {video.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 bg-primary-container/85 backdrop-blur-md px-2 py-0.5 rounded-sm text-white font-mono text-[11px] font-semibold tabular-nums">
                    {video.duration}
                  </div>
                </button>

                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                      {video.kicker}
                    </span>
                    <h3 className="text-[18px] leading-[24px] text-on-surface font-bold group-hover:text-steel-accent transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant">
                      {video.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="inline-flex items-center justify-between pt-3 text-steel-accent text-[14px] font-semibold group-hover:translate-x-1 transition-transform border-t border-border-subtle"
                  >
                    <span>Videoyu İncele</span>
                    <PlayCircle className="w-[18px] h-[18px]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 2025 CATALOG & FAST QUOTE FORM */}
      <section
        className="w-full py-20 lg:py-24 bg-slate-surface text-pure-white relative overflow-hidden"
        id="teklif-al"
      >
        <div className="relative max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="px-3 py-1 bg-white/10 rounded-sm text-[11px] font-bold text-pale-steel uppercase tracking-widest w-fit">
                Yeni 2025 Baskısı Yayında
              </span>
              <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-pure-white leading-tight text-balance">
                2025 Söve ve Cephe Sistemleri Kataloğumuzu İnceleyin
              </h2>
              <p className="text-[16px] lg:text-[18px] leading-[28px] text-pale-steel">
                180&apos;den fazla tescilli dekoratif söve, kat silmesi,
                payanda profili ve teknik montaj detay çizimlerini içeren güncel
                teknik kataloğumuzu hemen PDF formatında indirin.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    openDocModal({
                      title: 'Bialine Söve Kataloğu 2025 (Tam Teknik Sürüm)',
                      code: 'BL-SOV-2025',
                      format: 'PDF',
                      summary:
                        'BCT, BDS, BDN, BFU, BHR, BKS, BKP/BKB ve BL-SOV serilerinin tamamını içeren 2025 yılı teknik ürün kataloğu.',
                    })
                  }
                  className="inline-flex items-center gap-2.5 h-12 px-7 bg-pure-white hover:bg-canvas-light text-primary-container text-[14px] font-semibold rounded-sm transition-all shadow-xl group whitespace-nowrap"
                >
                  <Download className="w-5 h-5 text-secondary transition-transform group-hover:scale-110" />
                  <span>Bialine-Sove-Katalogu-2025.pdf (İndir)</span>
                </button>
                <a
                  href="tel:+902125851600"
                  className="inline-flex items-center gap-2.5 h-12 px-6 border border-white/25 hover:border-white text-pure-white text-[14px] font-semibold rounded-sm transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-5 h-5" />
                  <span>+90 212 585 16 00</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-pure-white text-on-surface p-6 sm:p-8 rounded-sm shadow-2xl">
                <div className="flex flex-col gap-1 mb-5">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                    Hızlı Numune & Proje Teklifi
                  </span>
                  <h3 className="text-[22px] leading-[30px] text-on-surface font-bold">
                    Projenize Özel Fiyatlandırma Alın
                  </h3>
                  <p className="text-[13px] text-on-surface-variant">
                    Metraj ve projenizin mimari detaylarını iletin; 24 saat
                    içerisinde teknik keşif raporu hazırlayalım.
                  </p>
                </div>
                <QuoteFormSection variant="home" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. QUICK ADDRESS & FACTORY CONTACT STRIP */}
      <section
        className="w-full bg-pure-white py-10 border-t border-border-subtle"
        id="iletisim-bolumu"
      >
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-surface-container rounded-sm flex items-center justify-center text-steel-accent shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant block">
                  Yönetim & Proje Ofisi
                </span>
                <span className="text-[18px] text-on-surface font-bold block">
                  Bahçelievler / İstanbul
                </span>
                <p className="text-[13px] text-on-surface-variant">
                  Mehmetçik Sk. Kat Plaza No:1/1 Kat: 4 D: 402, 34180
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-surface-container rounded-sm flex items-center justify-center text-steel-accent shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant block">
                  Doğrudan İletişim Hatları
                </span>
                <a
                  href="tel:+902125851600"
                  className="text-[18px] text-on-surface font-bold hover:text-steel-accent transition-colors block tabular-nums"
                >
                  +90 212 585 16 00
                </a>
                <a
                  href="tel:+905382713298"
                  className="text-[13px] text-on-surface-variant hover:text-steel-accent transition-colors block tabular-nums"
                >
                  +90 538 271 32 98 (WhatsApp Destek)
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-surface-container rounded-sm flex items-center justify-center text-steel-accent shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant block">
                  Proje & İhale E-Postası
                </span>
                <a
                  href="mailto:info@bialine.com"
                  className="text-[18px] text-on-surface font-bold hover:text-steel-accent transition-colors block"
                >
                  info@bialine.com
                </a>
                <span className="text-[13px] text-on-surface-variant">
                  Hafta içi 08:30 - 18:30 kesintisiz teknik destek
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary-container/75 backdrop-blur-md p-4"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-pure-white rounded-lg shadow-2xl border border-border-subtle overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="relative h-52 bg-slate-surface shrink-0">
                <SafeImage
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  fallbackLabel={activeArticle.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-primary-container/50 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Kapat"
                  className="absolute top-4 right-4 w-9 h-9 rounded-md bg-primary-container/80 text-white hover:bg-primary-container flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-secondary-container uppercase mb-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>
                      {activeArticle.code} · {activeArticle.kicker}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold leading-snug">
                    {activeArticle.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 overflow-y-auto space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-surface-container-low p-4 rounded-md">
                  {activeArticle.keySpecs.map((sp) => (
                    <div key={sp.label}>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant block">
                        {sp.label}
                      </span>
                      <span className="text-xs font-bold text-on-surface">
                        {sp.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 text-sm text-on-surface-variant leading-relaxed">
                  {activeArticle.details.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="px-6 py-4 bg-canvas-light border-t border-border-subtle flex items-center justify-between gap-3">
                <Link
                  href="/profiller"
                  onClick={() => setActiveArticle(null)}
                  className="text-sm font-semibold text-steel-accent hover:underline inline-flex items-center gap-1"
                >
                  <span>İlgili Profilleri İncele</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/iletisim"
                  onClick={() => setActiveArticle(null)}
                  className="h-10 px-5 rounded-sm bg-primary-container hover:bg-steel-accent text-white text-sm font-semibold inline-flex items-center transition-colors"
                >
                  Teknik Destek Al
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Showcase Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary-container/80 backdrop-blur-md p-4"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-pure-white rounded-lg shadow-2xl border border-border-subtle overflow-hidden"
            >
              <div className="relative h-60 bg-slate-surface">
                <SafeImage
                  src={activeVideo.image}
                  alt={activeVideo.title}
                  fallbackLabel={activeVideo.title}
                />
                <div className="absolute inset-0 bg-primary-container/55 flex flex-col justify-between p-5">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-primary-container/90 text-white text-[11px] font-bold uppercase tracking-wider rounded-sm">
                      {activeVideo.badge} · {activeVideo.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveVideo(null)}
                      aria-label="Kapat"
                      className="w-9 h-9 rounded-md bg-primary-container/80 text-white hover:bg-primary-container flex items-center justify-center"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="text-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary-container">
                      {activeVideo.kicker}
                    </span>
                    <h3 className="text-xl font-bold mt-1">
                      {activeVideo.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {activeVideo.description}
                </p>

                <div className="bg-surface-container-low rounded-md p-4 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-steel-accent">
                    Uygulama & İmalat Bölümleri
                  </div>
                  <ul className="space-y-1.5 text-xs text-on-surface font-mono">
                    {activeVideo.chapters.map((ch) => (
                      <li key={ch} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-steel-accent shrink-0" />
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <a
                    href={activeVideo.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto h-11 px-6 rounded-sm bg-error hover:bg-error/90 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>YouTube Kanalında Aç</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(null)}
                    className="w-full sm:w-auto h-11 px-6 rounded-sm border border-border-structural text-on-surface text-sm font-semibold hover:bg-canvas-light transition-colors"
                  >
                    Kapat
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
