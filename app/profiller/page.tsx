'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronRight,
  Download,
  Headphones,
  Layers,
  Search,
  X,
  ArrowRight,
  FileText,
  ShieldCheck,
  Ruler,
} from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
  CatalogProduct,
} from '@/lib/bialine-data';
import heroFacadeBanner from '@/src/assets/images/hero_facade_banner_1796252912404.jpg';
import { SafeImage } from '@/components/SafeImage';
import { useBialineUI } from '@/components/BialineUIContext';

const ITEMS_PER_PAGE = 16;

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams?.get('q') || '';

  const { openDocModal } = useBialineUI();
  const [selectedCategory, setSelectedCategory] = useState('tum');
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<
    'recommended' | 'code-asc' | 'width-asc' | 'width-desc'
  >('recommended');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(
    null
  );

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLocaleLowerCase('tr');
    let list = CATALOG_PRODUCTS.filter((item) => {
      if (selectedCategory !== 'tum' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLocaleLowerCase('tr').includes(q) ||
        item.subtitle.toLocaleLowerCase('tr').includes(q) ||
        item.code.toLocaleLowerCase('tr').includes(q) ||
        item.categoryLabel.toLocaleLowerCase('tr').includes(q)
      );
    });

    if (sortBy === 'code-asc') {
      list = [...list].sort((a, b) => a.code.localeCompare(b.code, 'tr'));
    } else if (sortBy === 'width-asc') {
      list = [...list].sort((a, b) => a.widthCm - b.widthCm);
    } else if (sortBy === 'width-desc') {
      list = [...list].sort((a, b) => b.widthCm - a.widthCm);
    } else {
      list = [...list].sort((a, b) => a.featuredOrder - b.featuredOrder);
    }

    return list;
  }, [selectedCategory, searchTerm, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchTerm(val);
    setCurrentPage(1);
  };

  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= safePage - 1 && i <= safePage + 1)
      ) {
        pages.push(i);
      }
    }
    return pages;
  }, [totalPages, safePage]);

  return (
    <div className="flex flex-col w-full bg-background">
      {/* 1. HERO STRIP */}
      <section className="relative w-full bg-[#0b1120] text-white overflow-hidden py-14 md:py-20 border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-25">
          <Image
            src={heroFacadeBanner}
            alt="Bialine Cephe Mimarisi"
            fill
            sizes="100vw"
            className="object-cover brightness-75 pointer-events-none select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1120] via-[#0b1120]/90 to-[#0b1120]/75" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-20">
          <nav
            aria-label="Ekmek Kırıntısı"
            className="flex items-center gap-1.5 text-slate-400 text-[12px] font-semibold mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Ana Sayfa
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span>Profiller</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-white font-semibold">
              Uygulama Profil Arşivi
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white/10 backdrop-blur border border-white/20 text-white text-[11px] font-bold uppercase tracking-wider mb-4">
                <Layers className="w-3.5 h-3.5 text-secondary-container" />
                <span>PROJELERİMİZDE UYGULADIĞIMIZ CEPHE PROFİLLERİ</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4 text-balance">
                Cephe Uygulamalarında Kullandığımız{' '}
                <span className="text-secondary-container">Profiller</span>
              </h1>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                Anahtar teslim dış cephe tasarım ve uygulama projelerimizde
                kullandığımız 146 adet dekoratif söve, kat silmesi, denizlik,
                harpuşta ve payanda profil kesiti.
              </p>
            </div>

            <div className="shrink-0 flex flex-wrap sm:flex-nowrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  openDocModal({
                    title: '2025 Söve & Dekoratif Profil Kataloğu',
                    code: 'BL-DEK-2025',
                    format: 'PDF',
                    summary:
                      '146 dekoratif profil, kesit ölçüleri, harç ve astar sarfiyat tablolarını içeren eksiksiz teknik katalog.',
                  })
                }
                className="inline-flex items-center gap-2 bg-steel-accent hover:bg-secondary text-white px-5 py-3 rounded-sm font-semibold text-sm shadow-sm transition-colors whitespace-nowrap"
              >
                <Download className="w-5 h-5" />
                <span>2025 Söve & Dekoratif Kataloğu (PDF İndir)</span>
              </button>

              <a
                href="tel:+902125851600"
                className="bg-white/10 backdrop-blur px-5 py-2.5 rounded-sm border border-white/20 flex items-center gap-3 text-white hover:bg-white/15 transition-colors"
              >
                <Headphones className="w-6 h-6 text-secondary-container shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-300 uppercase tracking-wider leading-none">
                    Hızlı Teklif Hattı
                  </span>
                  <span className="text-sm font-bold text-white leading-tight mt-1 tabular-nums">
                    0212 585 16 00
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN CATALOG CONTENT */}
      <section className="w-full py-12 lg:py-16">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* DESKTOP SIDEBAR */}
            <aside className="hidden lg:flex lg:col-span-3 flex-col gap-6">
              <div className="bg-pure-white rounded-sm shadow-sm p-4 border border-border-subtle">
                <div className="flex items-center justify-between pb-3 border-b border-border-subtle mb-3">
                  <div className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-steel-accent" />
                    <span className="text-[16px] text-on-surface font-semibold">
                      Profil Serileri
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-steel-accent uppercase tracking-wider tabular-nums">
                    146 PROFİL
                  </span>
                </div>

                <ul className="flex flex-col gap-1 text-[13px]">
                  {CATALOG_CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.id;
                    return (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onClick={() => handleCategoryChange(cat.id)}
                          className={`w-full flex items-center justify-between py-2 px-2.5 rounded-sm text-left transition-colors ${
                            active
                              ? 'bg-surface-container-high text-steel-accent font-semibold'
                              : 'text-on-surface hover:bg-canvas-light'
                          }`}
                        >
                          <span className="truncate pr-2">{cat.label}</span>
                          <span
                            className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold tabular-nums shrink-0 ${
                              active
                                ? 'bg-pure-white text-steel-accent'
                                : 'bg-surface-container-low text-on-surface-variant'
                            }`}
                          >
                            {cat.count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* MAIN GRID */}
            <div className="lg:col-span-9 flex flex-col gap-6">
              {/* Control Bar */}
              <div className="bg-pure-white p-3.5 px-4 rounded-sm shadow-sm border border-border-subtle flex flex-col gap-3">
                {/* Mobile Series Select */}
                <div className="lg:hidden flex flex-col gap-1.5">
                  <label
                    htmlFor="mobile-profile-series"
                    className="text-[11px] font-bold uppercase tracking-wider text-steel-accent flex items-center gap-1.5"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Profil Serisi</span>
                  </label>
                  <select
                    id="mobile-profile-series"
                    value={selectedCategory}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full bg-surface-container-low text-on-surface py-2.5 px-3 rounded-sm text-[13px] font-semibold border border-border-subtle focus:outline-none focus:ring-1 focus:ring-steel-accent"
                  >
                    {CATALOG_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label} ({cat.count})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex-1 w-full sm:max-w-md relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      placeholder="Profil Kodu veya Ölçü Ara (örn: BKS-0001, 15x3 cm)..."
                      className="w-full bg-surface-container-low pl-9 pr-8 py-2 text-on-surface rounded-sm border border-transparent text-[13px] focus:outline-none focus:border-steel-accent focus:bg-pure-white transition-colors"
                    />
                    {searchTerm && (
                      <button
                        type="button"
                        onClick={() => handleSearchChange('')}
                        aria-label="Aramayı temizle"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                    <div className="text-on-surface-variant text-[13px] whitespace-nowrap tabular-nums">
                      <strong className="text-on-surface font-semibold">
                        {filteredProducts.length}
                      </strong>{' '}
                      Profil listeleniyor
                    </div>

                    <select
                      value={sortBy}
                      onChange={(e) =>
                        setSortBy(
                          e.target.value as
                            | 'recommended'
                            | 'code-asc'
                            | 'width-asc'
                            | 'width-desc'
                        )
                      }
                      aria-label="Profil sıralaması"
                      className="bg-surface-container-low text-on-surface py-2 px-3 rounded-sm text-[13px] focus:outline-none focus:ring-1 focus:ring-steel-accent"
                    >
                      <option value="recommended">Önerilen Sıralama</option>
                      <option value="code-asc">Kod: A&apos;dan Z&apos;ye</option>
                      <option value="width-asc">
                        Genişlik: Küçükten Büyüğe
                      </option>
                      <option value="width-desc">
                        Genişlik: Büyükten Küçüğe
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Product Grid */}
              {visibleProducts.length === 0 ? (
                <div className="bg-pure-white rounded-sm border border-border-subtle p-12 text-center space-y-3">
                  <p className="text-base font-semibold text-on-surface">
                    Arama kriterinize uygun profil bulunamadı.
                  </p>
                  <p className="text-sm text-on-surface-variant">
                    Farklı bir seri seçin veya arama metnini temizleyin.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('tum');
                      setSearchTerm('');
                      setCurrentPage(1);
                    }}
                    className="h-10 px-5 rounded-sm bg-steel-accent text-white text-sm font-semibold"
                  >
                    Tüm Profilleri Göster
                  </button>
                </div>
              ) : (
                <ul className="grid grid-cols-2 md:grid-cols-4 gap-6 list-none p-0 m-0">
                  {visibleProducts.map((product) => (
                    <li key={product.id} className="flex flex-col">
                      <div className="relative overflow-hidden group rounded-lg bg-pure-white border border-border-subtle">
                        <div className="w-full aspect-square p-4 bg-pure-white">
                          <SafeImage
                            src={product.image}
                            alt={product.title}
                            fallbackLabel={product.title}
                            className="object-contain"
                          />
                        </div>
                        <div className="absolute inset-0 bg-slate-900/45 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="text-xs font-semibold py-2 px-3 bg-white text-slate-900 rounded-sm shadow hover:bg-slate-100 text-center w-full"
                          >
                            Devamını oku
                          </button>
                        </div>
                      </div>
                      <h2 className="text-base font-bold text-on-surface mt-3 text-center">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="hover:text-steel-accent transition-colors"
                        >
                          {product.title}
                        </button>
                        <span className="block text-xs font-normal text-on-surface-variant mt-1">
                          {product.subtitle}
                        </span>
                      </h2>
                    </li>
                  ))}
                </ul>
              )}

              {/* Pagination */}
              {filteredProducts.length > 0 && (
                <div className="mt-2 bg-pure-white p-4 rounded-sm shadow-sm border border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-1 text-[12px] font-semibold">
                    {pageNumbers.map((pageNum, idx) => {
                      const prev = pageNumbers[idx - 1];
                      const showEllipsis = prev && pageNum - prev > 1;
                      return (
                        <React.Fragment key={pageNum}>
                          {showEllipsis && (
                            <span className="px-1.5 text-on-surface-variant">
                              ...
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-9 h-9 rounded-sm flex items-center justify-center transition-colors tabular-nums ${
                              safePage === pageNum
                                ? 'bg-slate-surface text-pure-white font-bold'
                                : 'text-on-surface hover:bg-surface-container'
                            }`}
                          >
                            {pageNum}
                          </button>
                        </React.Fragment>
                      );
                    })}
                    {safePage < totalPages && (
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentPage((p) => Math.min(totalPages, p + 1))
                        }
                        className="h-9 px-3 rounded-sm flex items-center justify-center gap-1 text-steel-accent hover:bg-surface-container transition-colors font-semibold"
                      >
                        <span>Sonraki</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="text-on-surface-variant text-[13px] tabular-nums">
                    Toplam {filteredProducts.length} profil arasından{' '}
                    {startIndex + 1} -{' '}
                    {Math.min(
                      startIndex + ITEMS_PER_PAGE,
                      filteredProducts.length
                    )}{' '}
                    gösteriliyor
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary-container/75 backdrop-blur-md p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-pure-white rounded-lg shadow-2xl border border-border-subtle overflow-hidden"
            >
              <div className="bg-primary-container text-white p-5 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] text-secondary-container uppercase">
                    {selectedProduct.code} · {selectedProduct.categoryLabel}
                  </span>
                  <h3 className="text-xl font-bold mt-0.5">
                    {selectedProduct.title} — {selectedProduct.subtitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Kapat"
                  className="w-9 h-9 rounded-md flex items-center justify-center text-pale-steel hover:text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-5 aspect-square bg-canvas-light rounded-md border border-border-subtle p-4">
                  <SafeImage
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    fallbackLabel={selectedProduct.title}
                    className="object-contain"
                  />
                </div>

                <div className="sm:col-span-7 space-y-4">
                  <div className="grid grid-cols-2 gap-3 bg-surface-container-low p-4 rounded-md text-xs">
                    <div>
                      <span className="text-on-surface-variant block">
                        Kesit Genişlik × Kalınlık
                      </span>
                      <span className="font-bold text-on-surface tabular-nums">
                        {selectedProduct.widthCm} × {selectedProduct.thicknessCm}{' '}
                        cm
                      </span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block">
                        Standart Boy
                      </span>
                      <span className="font-bold text-on-surface tabular-nums">
                        {selectedProduct.lengthCm} cm
                      </span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block">
                        Çekirdek Yoğunluğu
                      </span>
                      <span className="font-bold text-on-surface">
                        {selectedProduct.density}
                      </span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block">
                        Yangın Sınıfı
                      </span>
                      <span className="font-bold text-steel-accent">
                        {selectedProduct.fireClass}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-on-surface-variant">
                    <ShieldCheck className="w-4 h-4 text-steel-accent shrink-0 mt-0.5" />
                    <span>
                      Kaplama: <strong>{selectedProduct.coating}</strong>. Bu
                      profil Bialine anahtar teslim cephe projelerinde
                      uygulanmaktadır; tekil ürün satışı yapılmamaktadır.
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/iletisim?urun=${encodeURIComponent(selectedProduct.code)}#teklif-al`}
                      onClick={() => setSelectedProduct(null)}
                      className="flex-1 h-11 px-4 rounded-sm bg-secondary hover:bg-steel-accent text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <Ruler className="w-4 h-4" />
                      <span>Bu Profille Uygulama Planla</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        const prod = selectedProduct;
                        setSelectedProduct(null);
                        openDocModal({
                          title: `${prod.title} — CAD Kesit & Teknik Föy`,
                          code: prod.code,
                          format: 'DWG',
                          summary: `${prod.subtitle} (${prod.categoryLabel}) profiline ait 1:1 DWG kesit çizimi ve uygulama föyü.`,
                          specs: [
                            `Ölçüler: ${prod.widthCm} × ${prod.thicknessCm} × ${prod.lengthCm} cm`,
                            `Çekirdek: ${prod.density}`,
                            `Kaplama: ${prod.coating}`,
                            `Yangın Tepki Sınıfı: ${prod.fireClass}`,
                          ],
                        });
                      }}
                      className="h-11 px-4 rounded-sm border border-border-structural hover:border-steel-accent text-on-surface text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <FileText className="w-4 h-4 text-steel-accent" />
                      <span>DWG Kesit</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center text-sm text-on-surface-variant">
          Profiller yükleniyor...
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
