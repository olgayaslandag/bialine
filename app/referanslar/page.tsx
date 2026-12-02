'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  Home,
  ChevronRight,
  ShieldCheck,
  Wrench,
  MapPin,
  ArrowRight,
  Building2,
  Ruler,
  Clock,
  CheckCircle2,
  Phone,
  Mail,
  Download,
  X,
  Layers,
} from 'lucide-react';
import {
  HERO_IMAGES,
  REFERENCE_PROJECTS,
  ReferenceProject,
} from '@/lib/bialine-data';
import { SafeImage } from '@/components/SafeImage';
import { useBialineUI } from '@/components/BialineUIContext';
import { QuoteFormSection } from '@/components/QuoteFormSection';

const FILTER_TABS = [
  { id: 'all', label: 'Tümü', count: '500+' },
  { id: 'sove', label: 'Dekoratif Söve & Restorasyon', count: '210' },
  { id: 'aluminyum', label: 'Alüminyum Kompozit', count: '140' },
  { id: 'silikon-cam', label: 'Silikon Giydirme Cam', count: '95' },
  { id: 'seramik', label: 'Seramik & Taş Kaplama', count: '70' },
] as const;

export default function ReferencesPage() {
  const { openDocModal } = useBialineUI();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] =
    useState<ReferenceProject | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'all') return REFERENCE_PROJECTS;
    return REFERENCE_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO */}
      <section className="relative w-full overflow-hidden bg-primary-container text-on-primary">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity scale-105"
          style={{ backgroundImage: `url('${HERO_IMAGES.references}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-primary-container/80 to-transparent" />

        <div className="relative max-w-[1380px] mx-auto px-6 lg:px-20 pt-28 pb-20 flex flex-col justify-end">
          <nav className="flex items-center gap-1.5 text-[12px] font-semibold text-pale-steel mb-6">
            <Link
              href="/"
              className="hover:text-pure-white transition-colors flex items-center gap-1"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Ana Sayfa</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-pale-steel/50" />
            <span className="text-pale-steel/80">Portfolyo</span>
            <ChevronRight className="w-3.5 h-3.5 text-pale-steel/50" />
            <span className="text-secondary-container font-semibold">
              Referans Projeler
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white/10 backdrop-blur-md self-start">
                <Building2 className="w-3.5 h-3.5 text-secondary-container" />
                <span className="text-[11px] font-bold tracking-widest uppercase text-secondary-container">
                  Mühendislik & Estetik Mirasımız
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] lg:leading-[66px] font-bold text-pure-white tracking-[-0.03em]">
                İmza Attığımız Cepheler,{' '}
                <br className="hidden sm:inline" />
                <span className="text-secondary-container font-semibold">
                  Prestijli Yapılar.
                </span>
              </h1>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between gap-4">
              <p className="text-[16px] lg:text-[18px] leading-[28px] text-pale-steel">
                Türkiye ve yurt dışında 500&apos;den fazla yapının dış kabuğunu
                Bialine mühendisliği, mikron düzeyinde hassasiyet ve üstün
                malzeme dayanımı ile buluşturduk.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-pale-steel text-[12px] font-semibold">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-secondary-container" />
                  <span>CE & EN 13830 Uyumlu</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-secondary-container" />
                  <span>Anahtar Teslim Montaj</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTER CONTROLLER BAR */}
      <section className="sticky top-0 z-30 w-full bg-pure-white/95 backdrop-blur-md shadow-sm border-b border-border-subtle">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20 py-3 flex items-center justify-between gap-6 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1 p-1 bg-surface-container-low rounded-sm shrink-0">
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 rounded-sm text-[13px] transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-pure-white text-on-surface shadow-sm font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface font-medium'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-sm text-[11px] font-bold tabular-nums ${
                      active
                        ? 'bg-surface-container text-steel-accent'
                        : 'bg-surface-container-low text-on-surface-variant'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hidden xl:flex items-center gap-2 shrink-0 text-[13px] text-on-surface-variant tabular-nums">
            <span>{visibleProjects.length} Öne Çıkan Proje Listeleniyor</span>
          </div>
        </div>
      </section>

      {/* 3. PORTFOLIO GRID */}
      <section className="w-full bg-surface py-16 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-steel-accent">
                Mimari Referans Koleksiyonu
              </span>
              <h2 className="text-2xl lg:text-[30px] font-bold text-on-surface mt-1">
                Öne Çıkan Mühendislik Projelerimiz
              </h2>
            </div>
            <p className="text-[15px] text-on-surface-variant max-w-md">
              Estetik detaylandırma, ısı köprüsü optimizasyonu ve rüzgar yükü
              hesaplamalarıyla tamamlanan referanslarımız.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group relative bg-pure-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-border-subtle"
              >
                <div className="relative w-full aspect-[16/11] overflow-hidden bg-slate-surface">
                  <SafeImage
                    src={project.image}
                    alt={project.title}
                    fallbackLabel={project.title}
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-sm bg-primary-container/90 backdrop-blur-md text-pure-white text-[11px] font-bold uppercase tracking-wider">
                      {project.categoryLabel}
                    </span>
                    <span className="px-2 py-0.5 rounded-sm bg-white/20 backdrop-blur-md text-pure-white text-[11px] font-bold tabular-nums">
                      {project.year}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-pure-white">
                    <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                      <MapPin className="w-4 h-4 text-secondary-container" />
                      <span>{project.location}</span>
                    </div>
                    <span className="text-[11px] font-bold text-secondary-container tabular-nums">
                      {project.areaLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between bg-pure-white">
                  <div>
                    <h3 className="text-[22px] leading-[30px] font-bold text-on-surface group-hover:text-steel-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant mt-2 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 bg-canvas-light p-3 rounded-sm space-y-1.5">
                    {project.specs.map((sp) => (
                      <div
                        key={sp.label}
                        className="flex items-center justify-between text-[11px] font-bold text-on-surface-variant"
                      >
                        <span>{sp.label}</span>
                        <span
                          className={
                            sp.highlight
                              ? 'text-steel-accent font-semibold tabular-nums'
                              : 'text-on-surface font-semibold tabular-nums'
                          }
                        >
                          {sp.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between pt-2 border-t border-border-subtle">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-[14px] text-steel-accent hover:text-on-surface font-semibold group/btn transition-colors"
                    >
                      <span>Teknik Çözümü İncele</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                    <Layers className="w-5 h-5 text-pale-steel" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RAKAMLARLA BAŞARIMIZ */}
      <section className="w-full bg-slate-surface text-on-primary py-20 lg:py-24 relative overflow-hidden">
        <div className="relative max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary-container">
              Mühendislik Güvenilirliği
            </span>
            <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-pure-white mt-1">
              Rakamlarla Başarımız
            </h2>
            <p className="text-[15px] text-pale-steel mt-2">
              Çeyrek asırlık tecrübe, kaliteden ödün vermeyen mühendislik
              disiplini ve uluslararası standartlarda üretim kapasitesi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md flex flex-col justify-between border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <Building2 className="w-7 h-7 text-secondary-container" />
                <span className="text-[11px] font-bold text-pale-steel tabular-nums">
                  1998 - 2025
                </span>
              </div>
              <div>
                <div className="text-5xl font-bold text-pure-white tracking-tight tabular-nums">
                  500<span className="text-secondary-container">+</span>
                </div>
                <h4 className="text-[18px] font-semibold text-pure-white mt-1">
                  Tamamlanan Proje
                </h4>
                <p className="text-[13px] text-pale-steel mt-2">
                  Rezidans, otel, ticari kule ve endüstriyel tesis cephe
                  uygulaması.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 text-[11px] font-bold text-secondary-container uppercase">
                Türkiye & Yurt Dışı Portföy
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md flex flex-col justify-between border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <Ruler className="w-7 h-7 text-secondary-container" />
                <span className="text-[11px] font-bold text-pale-steel">
                  TOPLAM ALAN
                </span>
              </div>
              <div>
                <div className="text-5xl font-bold text-pure-white tracking-tight tabular-nums">
                  1.2M
                  <span className="text-secondary-container text-2xl font-normal">
                    {' '}
                    m²
                  </span>
                </div>
                <h4 className="text-[18px] font-semibold text-pure-white mt-1">
                  Kaplanan Cephe Alanı
                </h4>
                <p className="text-[13px] text-pale-steel mt-2">
                  Söve, alüminyum, porselen ve giydirme cam sistemleri toplamı.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10">
                <div className="flex justify-between text-[11px] font-bold text-pale-steel mb-1">
                  <span>Yıllık Büyüme Hacmi</span>
                  <span className="text-pure-white tabular-nums">+22%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-secondary-container rounded-full w-[88%]" />
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md flex flex-col justify-between border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <Clock className="w-7 h-7 text-secondary-container" />
                <span className="text-[11px] font-bold text-pale-steel">
                  TESLİM PERFORMANSI
                </span>
              </div>
              <div>
                <div className="text-5xl font-bold text-pure-white tracking-tight tabular-nums">
                  %99.4
                </div>
                <h4 className="text-[18px] font-semibold text-pure-white mt-1">
                  Zamanında Teslim
                </h4>
                <p className="text-[13px] text-pale-steel mt-2">
                  Şantiye takvimine birebir sadakat ve tam zamanlı lojistik
                  koordinasyon.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 text-[11px] font-bold text-pale-steel">
                Planlı Lojistik & Şantiye Takibi
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md flex flex-col justify-between border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <CheckCircle2 className="w-7 h-7 text-secondary-container" />
                <span className="text-[11px] font-bold text-pale-steel">
                  KALİTE KONTROL
                </span>
              </div>
              <div>
                <div className="text-5xl font-bold text-pure-white tracking-tight tabular-nums">
                  0{' '}
                  <span className="text-secondary-container text-3xl font-medium">
                    HATA
                  </span>
                </div>
                <h4 className="text-[18px] font-semibold text-pure-white mt-1">
                  Şantiye Denetimi
                </h4>
                <p className="text-[13px] text-pale-steel mt-2">
                  ISO 9001 ve EN 13830 normlarına uygun 3 kademeli statik ve
                  sızdırmazlık testi.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 text-[11px] font-bold text-pale-steel uppercase tracking-wider">
                Akredite Laboratuvar Onaylı
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA CONVERSION */}
      <section className="w-full bg-surface-container py-20 lg:py-24" id="teklif-al">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="bg-pure-white rounded-xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-steel-accent">
                  Birlikte İnşa Edelim
                </span>
                <h3 className="text-3xl lg:text-[42px] lg:leading-[50px] font-bold text-on-surface tracking-tight mt-1 text-balance">
                  Sizin projenizi de{' '}
                  <span className="text-steel-accent">
                    referanslarımız arasına
                  </span>{' '}
                  katalım.
                </h3>
                <p className="text-[15px] text-on-surface-variant mt-3 max-w-xl">
                  Mimari projenizin cephe detaylarını, metrajını ve statik
                  beklentilerini bize iletin; mühendislik ekibimiz 24 saat
                  içinde malzeme analiz ve bütçelendirme dosyasını hazırlasın.
                </p>
              </div>
              <div className="mt-8">
                <QuoteFormSection variant="references" />
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-surface text-on-primary p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-luminosity"
                style={{ backgroundImage: `url('${HERO_IMAGES.supportDesk}')` }}
              />
              <div className="relative z-10 flex flex-col gap-5">
                <span className="px-3 py-1 rounded-sm bg-white/10 self-start text-[11px] font-bold tracking-widest uppercase text-secondary-container">
                  Mühendislik Destek Masası
                </span>
                <h4 className="text-[28px] leading-[36px] font-bold text-pure-white">
                  Doğrudan Cephe Mühendisimizle Görüşün
                </h4>
                <p className="text-[13px] leading-[20px] text-pale-steel">
                  Teknik şartnameler, rüzgar simülasyonları, numune ve mock-up
                  talepleri için teknik ofisimizle irtibata geçebilirsiniz.
                </p>

                <div className="flex flex-col gap-3 pt-2">
                  <a
                    href="tel:+902125851600"
                    className="flex items-center gap-3 p-3.5 rounded-sm bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-secondary-container shrink-0" />
                    <div>
                      <div className="text-[10px] font-bold text-pale-steel uppercase">
                        Merkez Santral
                      </div>
                      <div className="font-semibold text-pure-white tabular-nums">
                        +90 212 585 16 00
                      </div>
                    </div>
                  </a>
                  <a
                    href="mailto:proje@bialine.com"
                    className="flex items-center gap-3 p-3.5 rounded-sm bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-secondary-container shrink-0" />
                    <div>
                      <div className="text-[10px] font-bold text-pale-steel uppercase">
                        Proje & Teklif Departmanı
                      </div>
                      <div className="font-semibold text-pure-white">
                        proje@bialine.com
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      openDocModal({
                        title: '2025 Söve & Profil Kataloğu (PDF)',
                        code: 'BL-SOV-2025',
                        format: 'PDF',
                        summary:
                          'Tüm dekoratif söve, kat silmesi ve harpuşta kesitlerinin 1:1 teknik çizim kataloğu.',
                      })
                    }
                    className="flex items-center justify-between p-3.5 rounded-sm bg-steel-accent/30 hover:bg-steel-accent/50 transition-colors text-pure-white"
                  >
                    <div className="flex items-center gap-2">
                      <Download className="w-5 h-5 text-secondary-container shrink-0" />
                      <span className="text-xs font-semibold">
                        2025 Söve & Profil Kataloğu (PDF)
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-pale-steel">
                      48 MB
                    </span>
                  </button>
                </div>
              </div>

              <div className="relative z-10 pt-8 flex items-center justify-between text-[11px] font-bold tracking-wider text-pale-steel">
                <span>HADIMKÖY ENTEGRE ÜRETİM TESİSİ</span>
                <span>İSTANBUL / TÜRKİYE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary-container/75 backdrop-blur-md p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-pure-white rounded-xl shadow-2xl border border-border-subtle overflow-hidden"
            >
              <div className="relative h-60 bg-slate-surface">
                <SafeImage
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fallbackLabel={selectedProject.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-primary-container/40 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Kapat"
                  className="absolute top-4 right-4 w-9 h-9 rounded-md bg-primary-container/80 text-white hover:bg-primary-container flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <div className="text-xs font-bold uppercase tracking-wider text-secondary-container mb-1">
                    {selectedProject.categoryLabel} · {selectedProject.location} ·{' '}
                    {selectedProject.year}
                  </div>
                  <h3 className="text-2xl font-bold">{selectedProject.title}</h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {selectedProject.engineerNotes}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-surface-container-low p-4 rounded-md">
                  {selectedProject.specs.map((sp) => (
                    <div key={sp.label}>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant block">
                        {sp.label}
                      </span>
                      <span className="text-sm font-bold text-on-surface tabular-nums">
                        {sp.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
                  <span className="font-semibold text-on-surface">
                    Kullanılan Sistem Kodları:
                  </span>
                  <span className="font-mono text-steel-accent">
                    {selectedProject.systemCodes.join(' · ')}
                  </span>
                </div>

                <div className="flex justify-end gap-3 pt-2 border-t border-border-subtle">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="h-10 px-5 rounded-sm border border-border-structural text-sm font-semibold text-on-surface hover:bg-canvas-light"
                  >
                    Kapat
                  </button>
                  <Link
                    href="/iletisim#teklif-al"
                    onClick={() => setSelectedProject(null)}
                    className="h-10 px-5 rounded-sm bg-secondary hover:bg-steel-accent text-white text-sm font-semibold inline-flex items-center gap-1.5"
                  >
                    <span>Benzer Proje Teklifi Al</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
