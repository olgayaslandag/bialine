'use client';

import React, { useCallback, useRef, useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Clock,
  Layers,
  MoveHorizontal,
  Thermometer,
} from 'lucide-react';
import beforeApartmentImg from '@/src/assets/images/before_apartment_facade_1795740691530.jpg';
import afterApartmentImg from '@/src/assets/images/after_apartment_facade_1795740708953.jpg';
import beforeVillaImg from '@/src/assets/images/before_villa_facade_1795740692429.jpg';
import afterVillaImg from '@/src/assets/images/after_villa_facade_1795740710057.jpg';
import beforeCommercialImg from '@/src/assets/images/before_commercial_tr_facade_1796068211036.jpg';
import afterCommercialImg from '@/src/assets/images/after_commercial_tr_facade_1796068236427.jpg';

interface TransformationCase {
  id: string;
  tabLabel: string;
  title: string;
  location: string;
  year: string;
  beforeCaption: string;
  afterCaption: string;
  summary: string;
  appliedSystems: string;
  areaMetric: string;
  durationMetric: string;
  efficiencyMetric: string;
  beforeImage: StaticImageData;
  afterImage: StaticImageData;
  quoteParam: string;
}

const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'apartman',
    tabLabel: '01 · Apartman Yenileme',
    title: 'Köşe Apartman Mantolama & Neoklasik Söve Dönüşümü',
    location: 'Bahçelievler, İstanbul',
    year: '2025',
    beforeCaption: 'Yalıtımsız Eski Sıva & Süssüz Pencere Boşlukları',
    afterCaption: '30 Dansite EPS Mantolama, BCT Pencere Sövesi & BKS Kat Silmesi',
    summary:
      'Yıpranmış ve ısı köprüleri oluşturan 5 katlı köşe apartman cephesi; Bialine 30 dansite söve, kat silmesi, köşe taşı ve cam korkuluk uygulamalarıyla hem estetik değer hem yüksek ısı yalıtımı kazandı.',
    appliedSystems: 'BL-DKR01 Pencere Sövesi · BKS Kat Silmesi · BHR Harpuşta',
    areaMetric: '1.450 m²',
    durationMetric: '28 İş Günü',
    efficiencyMetric: '%42 Isı Tasarrufu',
    beforeImage: beforeApartmentImg,
    afterImage: afterApartmentImg,
    quoteParam: 'Apartman Mantolama ve Söve Dönüşümü',
  },
  {
    id: 'villa',
    tabLabel: '02 · Müstakil Villa Cephe',
    title: 'Kaba Sıvadan Neoklasik Taş & Söve Mimariye Geçiş',
    location: 'Bodrum, Muğla',
    year: '2025',
    beforeCaption: 'Kaba Sıvalı Ham Betonarme Yapı Kabuğu',
    afterCaption: 'Bialine Mineral Zırhlı Söve, Kilit Taşı, Köşe Rustik & Harpuşta',
    summary:
      'Kaba sıva aşamasındaki müstakil villa cephesi, UV ve deniz iklimine dayanımlı mineral dolgulu akrilik zırhlı Bialine dekoratif profillerle zamansız bir neoklasik kimliğe kavuşturuldu.',
    appliedSystems: 'BDS Taçlı Söve · BKT Köşe Taşı · BHR Bahçe & Çatı Harpuşta',
    areaMetric: '680 m²',
    durationMetric: '18 İş Günü',
    efficiencyMetric: '%38 Enerji Verimi',
    beforeImage: beforeVillaImg,
    afterImage: afterVillaImg,
    quoteParam: 'Villa Dekoratif Cephe Uygulaması',
  },
  {
    id: 'ticari',
    tabLabel: '03 · Ticari Plaza Cephe',
    title: 'Eski İş Merkezinden Alüminyum Kompozit & Cam Plazaya',
    location: 'Şişli, İstanbul',
    year: '2024',
    beforeCaption: 'Yıpranmış Brüt Beton Cephe & Eski Doğramalar',
    afterCaption: '4mm PVDF Alüminyum Kompozit Panel & Strüktürel Cam Cephe',
    summary:
      'Ekonomik ömrünü tamamlamış 5 katlı ticari köşe iş merkezi; havalandırmalı alüminyum alt konstrüksiyon, antrasit-gümüş PVDF kompozit levhalar ve gizli kanatlı ısıcam sistemiyle kurumsal prestij kazandı.',
    appliedSystems: 'BL-ALU02 PVDF Kompozit · BL-GLS03 Strüktürel Cam Cephe',
    areaMetric: '2.200 m²',
    durationMetric: '42 İş Günü',
    efficiencyMetric: 'A2-s1 Yanmazlık',
    beforeImage: beforeCommercialImg,
    afterImage: afterCommercialImg,
    quoteParam: 'Ticari Bina Kompozit & Cam Cephe Modernizasyonu',
  },
];

export function BeforeAfterSection() {
  const [activeCaseId, setActiveCaseId] = useState<string>(TRANSFORMATION_CASES[0].id);
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase =
    TRANSFORMATION_CASES.find((item) => item.id === activeCaseId) ??
    TRANSFORMATION_CASES[0];

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, ratio));
    setSliderPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(100, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPosition(100);
    }
  };

  const handleSelectCase = (id: string) => {
    setActiveCaseId(id);
    setSliderPosition(50);
  };

  return (
    <section
      className="w-full py-20 lg:py-24 bg-[#0b1120] text-pure-white border-t border-white/10"
      id="oncesi-sonrasi"
    >
      <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
        {/* Header & Project Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary-container">
              Cephe Dönüşüm Vitrini · Öncesi &amp; Sonrası
            </span>
            <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold tracking-[-0.02em] text-white text-balance">
              Eski Cepheden Prestijli Mimariye Somut Dönüşüm
            </h2>
            <p className="text-[15px] leading-[24px] text-pale-steel">
              Kaydırma çubuğunu sağa veya sola sürükleyerek yalıtımsız ve eski
              dış cephelerin Bialine söve, mantolama ve kompozit uygulamalarıyla
              nasıl yenilendiğini karşılaştırın.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/5 border border-white/10 rounded-sm w-fit"
            role="tablist"
            aria-label="Öncesi ve Sonrası dönüşüm projeleri"
          >
            {TRANSFORMATION_CASES.map((item) => {
              const isSelected = item.id === activeCase.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCase(item.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-secondary text-white shadow-sm'
                      : 'text-pale-steel hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Comparison Stage */}
        <div className="flex flex-col gap-6">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            role="slider"
            tabIndex={0}
            aria-label={`${activeCase.title} öncesi ve sonrası karşılaştırma kaydırıcısı`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(sliderPosition)}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-sm overflow-hidden border border-white/15 bg-[#070d18] select-none cursor-ew-resize touch-none shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
          >
            {/* AFTER LAYER (Base full image) */}
            <Image
              src={activeCase.afterImage}
              alt={`${activeCase.title} — Sonrası`}
              fill
              sizes="(max-width: 768px) 100vw, 1280px"
              priority={activeCase.id === 'apartman'}
              className="object-cover pointer-events-none select-none"
            />

            {/* BEFORE LAYER (Clipped from left to sliderPosition%) */}
            <div
              className="absolute inset-0 pointer-events-none select-none"
              style={{
                clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                transition: isDragging
                  ? 'none'
                  : 'clip-path 150ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <Image
                src={activeCase.beforeImage}
                alt={`${activeCase.title} — Öncesi`}
                fill
                sizes="(max-width: 768px) 100vw, 1280px"
                priority={activeCase.id === 'apartman'}
                className="object-cover pointer-events-none select-none"
              />
            </div>

            {/* Subtle top/bottom contrast gradient for crisp label legibility */}
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent pointer-events-none" />

            {/* Top-left ÖNCESİ label */}
            <div
              className={`absolute top-4 left-4 pointer-events-none transition-opacity duration-150 ${
                sliderPosition < 14 ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#070d18]/90 backdrop-blur-md border border-white/20 text-[11px] font-bold tracking-widest uppercase text-slate-200">
                Öncesi
              </span>
            </div>

            {/* Top-right SONRASI label */}
            <div
              className={`absolute top-4 right-4 pointer-events-none transition-opacity duration-150 ${
                sliderPosition > 86 ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-secondary/95 backdrop-blur-md border border-white/20 text-[11px] font-bold tracking-widest uppercase text-white">
                Sonrası · Bialine
              </span>
            </div>

            {/* Bottom captions showing exactly what changed */}
            <div className="hidden md:flex items-center justify-between gap-4 absolute bottom-4 left-4 right-4 pointer-events-none text-xs">
              <span
                className={`px-3 py-1.5 rounded-sm bg-[#070d18]/85 backdrop-blur-md text-slate-200 border border-white/10 transition-opacity duration-150 ${
                  sliderPosition < 24 ? 'opacity-0' : 'opacity-100'
                }`}
              >
                {activeCase.beforeCaption}
              </span>
              <span
                className={`px-3 py-1.5 rounded-sm bg-[#070d18]/85 backdrop-blur-md text-white border border-white/10 transition-opacity duration-150 ${
                  sliderPosition > 76 ? 'opacity-0' : 'opacity-100'
                }`}
              >
                {activeCase.afterCaption}
              </span>
            </div>

            {/* Vertical Divider & Tactile Handle */}
            <div
              className="absolute inset-y-0 w-[2px] bg-white shadow-[0_0_14px_rgba(0,0,0,0.75)] pointer-events-none"
              style={{
                left: `${sliderPosition}%`,
                transform: 'translateX(-50%)',
                transition: isDragging
                  ? 'none'
                  : 'left 150ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-pure-white text-primary-container border-2 border-secondary shadow-xl flex items-center justify-center">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Quick Snap Controls & Project Technical Proof Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2 border-t border-white/10">
            <div className="lg:col-span-6 flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-pale-steel">
                <span>{activeCase.location}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeCase.year}</span>
                <span aria-hidden="true">·</span>
                <span>{activeCase.appliedSystems}</span>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-white tracking-tight">
                {activeCase.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                {activeCase.summary}
              </p>
            </div>

            <div className="lg:col-span-3 grid grid-cols-3 lg:grid-cols-1 gap-3 border-y lg:border-y-0 lg:border-x border-white/10 py-4 lg:py-0 lg:px-6">
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-secondary-container shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-pale-steel block">
                    Uygulama Alanı
                  </span>
                  <span className="text-sm font-bold text-white tabular-nums">
                    {activeCase.areaMetric}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-secondary-container shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-pale-steel block">
                    Teslim Süresi
                  </span>
                  <span className="text-sm font-bold text-white tabular-nums">
                    {activeCase.durationMetric}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Thermometer className="w-4 h-4 text-secondary-container shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-pale-steel block">
                    Performans Kazanımı
                  </span>
                  <span className="text-sm font-bold text-white tabular-nums">
                    {activeCase.efficiencyMetric}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-3">
              <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-sm">
                <button
                  type="button"
                  onClick={() => setSliderPosition(100)}
                  className={`flex-1 py-1.5 text-[11px] font-semibold rounded-sm transition-colors whitespace-nowrap ${
                    sliderPosition > 85
                      ? 'bg-white text-primary-container'
                      : 'text-pale-steel hover:text-white'
                  }`}
                >
                  Öncesi
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPosition(50)}
                  className={`flex-1 py-1.5 text-[11px] font-semibold rounded-sm transition-colors whitespace-nowrap ${
                    sliderPosition >= 35 && sliderPosition <= 65
                      ? 'bg-white text-primary-container'
                      : 'text-pale-steel hover:text-white'
                  }`}
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPosition(0)}
                  className={`flex-1 py-1.5 text-[11px] font-semibold rounded-sm transition-colors whitespace-nowrap ${
                    sliderPosition < 15
                      ? 'bg-white text-primary-container'
                      : 'text-pale-steel hover:text-white'
                  }`}
                >
                  Sonrası
                </button>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                <Link
                  href={`/iletisim?urun=${encodeURIComponent(activeCase.quoteParam)}`}
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-secondary hover:bg-steel-accent text-white text-xs font-semibold rounded-sm transition-colors whitespace-nowrap"
                >
                  <Building2 className="w-4 h-4 shrink-0" />
                  <span>Binanız İçin Keşif &amp; Teklif Alın</span>
                </Link>
                <Link
                  href="/referanslar"
                  className="inline-flex items-center justify-center gap-1.5 h-10 px-4 border border-white/20 hover:border-white text-xs font-semibold text-white rounded-sm transition-colors whitespace-nowrap"
                >
                  <span>Tüm Referans Projeler</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
