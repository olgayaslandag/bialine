'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Download,
  FileText,
  Layers,
  Ruler,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  FacadeSolution,
  FacadeSolutionDetail,
  ReferenceProject,
  SpecMatrixRow,
} from '@/lib/bialine-data';
import { SafeImage } from './SafeImage';
import { useBialineUI } from './BialineUIContext';
import { QuoteFormSection } from './QuoteFormSection';

interface SolutionDetailViewProps {
  solution: FacadeSolution;
  detail: FacadeSolutionDetail;
  specRow?: SpecMatrixRow;
  relatedProjects: ReferenceProject[];
  otherSolutions: FacadeSolution[];
}

export function SolutionDetailView({
  solution,
  detail,
  specRow,
  relatedProjects,
  otherSolutions,
}: SolutionDetailViewProps) {
  const { openDocModal } = useBialineUI();

  return (
    <div className="flex flex-col w-full">
      {/* 1. DEDICATED SOLUTION HERO */}
      <section className="relative w-full bg-primary-container text-on-primary pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-container via-primary-container/95 to-primary-container/85 pointer-events-none" />
        <div className="relative max-w-[1380px] mx-auto px-6 lg:px-20 flex flex-col gap-6">
          <nav
            aria-label="Sayfa konumu"
            className="flex flex-wrap items-center gap-1.5 text-pale-steel text-[12px] font-semibold uppercase tracking-wider"
          >
            <Link href="/" className="hover:text-pure-white transition-colors">
              Ana Sayfa
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              href="/cozumler"
              className="hover:text-pure-white transition-colors"
            >
              Çözümler
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-secondary-container font-semibold">
              {solution.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-secondary-container">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-white/10 border border-white/15">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{solution.code}</span>
                </span>
                <span className="text-pale-steel">{solution.kicker}</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="text-pale-steel">{solution.standard}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] lg:leading-[60px] font-bold tracking-[-0.03em] text-pure-white text-balance">
                {solution.title}
              </h1>

              <p className="text-[16px] lg:text-[18px] leading-[28px] lg:leading-[30px] text-pale-steel max-w-2xl">
                {detail.heroSubtitle}
              </p>

              <div className="grid grid-cols-3 gap-3 bg-white/5 border border-white/10 rounded-sm p-4 sm:p-5 mt-1">
                {solution.specs.map((sp) => (
                  <div key={sp.label} className="flex flex-col gap-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-pale-steel">
                      {sp.label}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-pure-white tabular-nums">
                      {sp.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="#sistem-teklif"
                  className="inline-flex items-center gap-2 h-12 px-7 bg-secondary hover:bg-steel-accent text-pure-white text-sm font-semibold rounded-sm transition-colors whitespace-nowrap"
                >
                  <span>Bu Sistem İçin Teklif Al</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {specRow && (
                  <button
                    type="button"
                    onClick={() =>
                      openDocModal({
                        title: `${specRow.name} — Teknik Şartname & DWG Paketi`,
                        code: specRow.code,
                        format: 'DWG',
                        summary: `${solution.title} için 1:5 kesit detayları, ankraj hesapları ve ihale teknik şartnamesi.`,
                        specs: [
                          `Çekirdek Yapısı: ${specRow.core}`,
                          `Yangın Sınıfı: ${specRow.fireClass}`,
                          `Isıl Değer: ${specRow.uValue}`,
                          `Rüzgar Dayanımı: ${specRow.windResistance}`,
                        ],
                      })
                    }
                    className="inline-flex items-center gap-2 h-12 px-6 bg-white/10 hover:bg-white/15 border border-white/25 text-pure-white text-sm font-semibold rounded-sm transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 text-secondary-container" />
                    <span>DWG &amp; Şartname İndir</span>
                  </button>
                )}

                {detail.showCatalogCta && (
                  <Link
                    href="/profiller"
                    className="inline-flex items-center gap-2 h-12 px-6 border border-white/20 hover:border-white text-pale-steel hover:text-white text-sm font-semibold rounded-sm transition-colors whitespace-nowrap"
                  >
                    <span>146 Profili İncele</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden border border-white/15 shadow-2xl bg-slate-surface">
                <SafeImage
                  src={solution.image}
                  alt={solution.title}
                  fallbackLabel={solution.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs text-white">
                  <span className="font-semibold">{solution.highlights}</span>
                  <span className="px-2.5 py-1 bg-primary-container/90 rounded-sm font-mono text-[11px] text-secondary-container shrink-0">
                    {solution.code}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LAYER STRUCTURE & SYSTEM CROSS-SECTION */}
      <section className="w-full bg-canvas-light py-20 lg:py-24 border-b border-border-subtle">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
                Sistem Mimarisi &amp; Katman Analizi
              </span>
              <h2 className="text-3xl lg:text-[36px] lg:leading-[44px] font-bold text-on-surface text-balance">
                {detail.overviewHeading}
              </h2>
              <p className="text-[15px] leading-[26px] text-on-surface-variant">
                {solution.longDesc}
              </p>

              <div className="pt-2 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-on-surface">
                  Öne Çıkan Kullanım Alanları
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                  {detail.idealFor.map((useCase) => (
                    <li
                      key={useCase}
                      className="flex items-center gap-2 text-sm text-on-surface-variant"
                    >
                      <Check className="w-4 h-4 text-secondary shrink-0" />
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {detail.layers.map((layer) => (
                <div
                  key={layer.title}
                  className="bg-pure-white p-6 rounded-sm border border-border-subtle shadow-sm flex flex-col gap-2.5"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    {layer.material}
                  </div>
                  <h3 className="text-lg font-bold text-on-surface">
                    {layer.title}
                  </h3>
                  <p className="text-[13px] leading-[21px] text-on-surface-variant">
                    {layer.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ENGINEERING ADVANTAGES & TECHNICAL MATRIX ROW */}
      <section className="w-full bg-pure-white py-20 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
                Performans &amp; Mühendislik Kazanımları
              </span>
              <h2 className="text-3xl lg:text-[36px] lg:leading-[44px] font-bold text-on-surface">
                Neden {solution.title}?
              </h2>
            </div>
            <Link
              href="/cozumler"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-steel-accent hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Tüm Çözümleri Karşılaştır</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {detail.advantages.map((adv) => (
              <div
                key={adv.title}
                className="bg-surface-container-low p-6 rounded-sm border border-border-subtle flex flex-col gap-2.5"
              >
                <div className="w-9 h-9 rounded-sm bg-pure-white border border-border-subtle flex items-center justify-center text-secondary">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-[17px] font-bold text-on-surface">
                  {adv.title}
                </h3>
                <p className="text-[13px] leading-[20px] text-on-surface-variant">
                  {adv.description}
                </p>
              </div>
            ))}
          </div>

          {/* Dedicated System Spec Card */}
          {specRow && (
            <div className="bg-primary-container text-pure-white rounded-sm p-6 lg:p-8 border border-white/10 shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-secondary-container">
                    Teknik Veri Kartı · {specRow.code}
                  </span>
                  <h3 className="text-2xl font-bold mt-1">{specRow.name}</h3>
                  <p className="text-sm text-pale-steel mt-0.5">
                    {specRow.subtitle}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openDocModal({
                        title: `${specRow.name} — DWG Kesit Detayları`,
                        code: specRow.code,
                        format: 'DWG',
                        summary: `${specRow.subtitle} için 1:5 ve 1:10 ölçekli AutoCAD kesit detayları, bağlantı ankraj ölçüleri ve kat birleşim çizimleri.`,
                        specs: [
                          `Çekirdek Yapısı: ${specRow.core}`,
                          `Yangın Sınıfı: ${specRow.fireClass}`,
                          `Ölçü & Modül: ${specRow.dimensions}`,
                          `Rüzgar Yükü Dayanımı: ${specRow.windResistance}`,
                        ],
                      })
                    }
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-sm bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>DWG Kesit İndir</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openDocModal({
                        title: `${specRow.name} — Teknik Şartname`,
                        code: specRow.code,
                        format: 'ŞARTNAME',
                        summary: `${specRow.name} sistemi için ihale dosyasına doğrudan eklenebilir teknik malzeme ve uygulama şartnamesi.`,
                        specs: [
                          `Montaj Sistemi: ${specRow.mountType}`,
                          `Isıl Performans: ${specRow.uValue}`,
                          `Yangın Tepki Sınıfı: ${specRow.fireClass}`,
                        ],
                      })
                    }
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-sm bg-secondary hover:bg-steel-accent text-white text-xs font-semibold transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Teknik Şartname Al</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 pt-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-pale-steel block">
                    Malzeme Çekirdeği
                  </span>
                  <span className="text-sm font-semibold text-white mt-1 block">
                    {specRow.core}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-pale-steel block">
                    Yangın Sınıfı
                  </span>
                  <span className="text-sm font-semibold text-secondary-container mt-1 block">
                    {specRow.fireClass}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-pale-steel block">
                    Isı İletim (U / λ)
                  </span>
                  <span className="text-sm font-mono font-semibold text-white mt-1 block tabular-nums">
                    {specRow.uValue}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-pale-steel block">
                    Rüzgar Dayanımı
                  </span>
                  <span className="text-sm font-semibold text-white mt-1 block tabular-nums">
                    {specRow.windResistance}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-pale-steel block">
                    Modül &amp; Ölçü
                  </span>
                  <span className="text-sm font-semibold text-white mt-1 block tabular-nums">
                    {specRow.dimensions}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-pale-steel block">
                    Montaj Tipi
                  </span>
                  <span className="text-sm font-semibold text-white mt-1 block">
                    {specRow.mountType}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. SITE APPLICATION STEPS */}
      <section className="w-full bg-surface-container-low py-20 lg:py-24 border-y border-border-subtle">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20 flex flex-col gap-12">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
              Saha Uygulama Protokolü
            </span>
            <h2 className="text-3xl lg:text-[36px] lg:leading-[44px] font-bold text-on-surface">
              4 Adımda Şantiye Montaj Süreci
            </h2>
            <p className="text-[15px] text-on-surface-variant">
              Projelendirmeden saha teslimine kadar sertifikalı Bialine uygulama
              ekiplerimizin takip ettiği standart mühendislik iş akışı.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {detail.applicationSteps.map((st) => (
              <div
                key={st.step}
                className="bg-pure-white p-6 rounded-sm border border-border-subtle flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-secondary font-mono tabular-nums">
                    {st.step}
                  </span>
                  <Wrench className="w-4 h-4 text-steel-accent" />
                </div>
                <h3 className="text-lg font-bold text-on-surface">{st.title}</h3>
                <p className="text-[13px] leading-[20px] text-on-surface-variant">
                  {st.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RELATED PROJECTS */}
      {relatedProjects.length > 0 && (
        <section className="w-full bg-pure-white py-20 lg:py-24">
          <div className="max-w-[1380px] mx-auto px-6 lg:px-20 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
                  Sahada Kanıtlanmış Uygulamalar
                </span>
                <h2 className="text-3xl lg:text-[36px] font-bold text-on-surface mt-1">
                  Bu Sistemin Kullanıldığı Referans Projeler
                </h2>
              </div>
              <Link
                href="/referanslar"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-steel-accent hover:underline"
              >
                <span>Tüm Projeleri İncele</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.slice(0, 3).map((proj) => (
                <div
                  key={proj.id}
                  className="bg-canvas-light rounded-sm border border-border-subtle overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] bg-slate-surface overflow-hidden">
                    <SafeImage
                      src={proj.image}
                      alt={proj.title}
                      fallbackLabel={proj.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[11px] font-semibold text-secondary-container uppercase tracking-wider">
                        {proj.location} · {proj.year}
                      </span>
                      <h3 className="text-lg font-bold leading-snug">
                        {proj.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {proj.description}
                    </p>
                    <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-xs font-semibold text-on-surface tabular-nums">
                      <span>{proj.areaLabel}</span>
                      <Link
                        href="/referanslar"
                        className="text-steel-accent hover:underline inline-flex items-center gap-1"
                      >
                        <span>Detay</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. OTHER SOLUTIONS CROSS-NAV */}
      <section className="w-full bg-canvas-light py-14 border-t border-border-subtle">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20 flex flex-col gap-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary">
            <Layers className="w-4 h-4" />
            <span>Diğer Cephe Sistem Çözümlerimiz</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherSolutions.map((item) => (
              <Link
                key={item.id}
                href={`/cozumler/${item.id}`}
                className="group bg-pure-white p-5 rounded-sm border border-border-subtle hover:border-steel-accent transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="text-[11px] font-mono font-bold text-steel-accent">
                    {item.code}
                  </span>
                  <h3 className="text-base font-bold text-on-surface group-hover:text-steel-accent transition-colors mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">
                    {item.kicker}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-steel-accent">
                  <span>Sisteme Git</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SYSTEM QUOTE CTA */}
      <section
        className="w-full bg-pure-white py-20 lg:py-24 border-t border-border-subtle"
        id="sistem-teklif"
      >
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="bg-primary-container text-on-primary rounded-sm p-8 lg:p-14 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 text-secondary-container text-[11px] font-bold uppercase tracking-widest">
                  <Ruler className="w-4 h-4" />
                  <span>{solution.code} Özel Keşif &amp; Metraj</span>
                </div>
                <h2 className="text-3xl lg:text-[38px] lg:leading-[46px] font-bold text-pure-white text-balance">
                  {solution.title} Projeniz İçin Mühendislik Teklifi Alın
                </h2>
                <p className="text-[15px] leading-[24px] text-pale-steel">
                  Metraj ve cephe bilgilerinizi paylaşın; uzman teknik ofisimiz
                  statik ankraj, ısı analizi ve birim fiyat teklifini 24 saat
                  içerisinde hazırlasın.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={`/iletisim?urun=${encodeURIComponent(solution.title)}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-secondary-container hover:underline"
                  >
                    <Building2 className="w-4 h-4" />
                    <span>Numune &amp; Dosya Yüklemeli Detaylı Form</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 bg-pure-white text-on-surface p-6 lg:p-8 rounded-sm shadow-xl">
                <QuoteFormSection variant="solutions" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
