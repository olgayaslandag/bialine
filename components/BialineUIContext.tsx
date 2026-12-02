'use client';

import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  X,
  FileText,
  Download,
  CheckCircle2,
  ArrowRight,
  Building2,
  Layers,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  FACADE_SOLUTIONS,
  LED_FACADE_SYSTEM,
  REFERENCE_PROJECTS,
  TECHNICAL_ARTICLES,
} from '@/lib/bialine-data';

export interface DocModalPayload {
  title: string;
  code: string;
  format: 'PDF' | 'DWG' | 'ŞARTNAME' | 'BIM/CAD ARŞİV';
  summary: string;
  specs?: string[];
}

export type LegalDocType = 'kvkk' | 'gizlilik' | 'kullanim' | null;

interface BialineUIContextValue {
  openSearch: () => void;
  openDocModal: (payload: DocModalPayload) => void;
  openLegalModal: (type: LegalDocType) => void;
}

const BialineUIContext = createContext<BialineUIContextValue | null>(null);

export function useBialineUI() {
  const ctx = useContext(BialineUIContext);
  if (!ctx) {
    throw new Error('useBialineUI must be used within BialineUIProvider');
  }
  return ctx;
}

export function BialineUIProvider({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [docModal, setDocModal] = useState<DocModalPayload | null>(null);
  const [docDownloaded, setDocDownloaded] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalDocType>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDocModal(null);
        setLegalModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    const allSolutions = [...FACADE_SOLUTIONS, LED_FACADE_SYSTEM];
    if (!q) {
      return {
        solutions: allSolutions.slice(0, 4),
        products: CATALOG_PRODUCTS.slice(0, 6),
        projects: REFERENCE_PROJECTS.slice(0, 3),
        articles: TECHNICAL_ARTICLES.slice(0, 2),
      };
    }

    return {
      solutions: allSolutions.filter(
        (s) =>
          s.title.toLocaleLowerCase('tr').includes(q) ||
          s.code.toLocaleLowerCase('tr').includes(q) ||
          s.shortDesc.toLocaleLowerCase('tr').includes(q)
      ),
      products: CATALOG_PRODUCTS.filter(
        (p) =>
          p.title.toLocaleLowerCase('tr').includes(q) ||
          p.subtitle.toLocaleLowerCase('tr').includes(q) ||
          p.code.toLocaleLowerCase('tr').includes(q) ||
          p.categoryLabel.toLocaleLowerCase('tr').includes(q)
      ).slice(0, 8),
      projects: REFERENCE_PROJECTS.filter(
        (pr) =>
          pr.title.toLocaleLowerCase('tr').includes(q) ||
          pr.location.toLocaleLowerCase('tr').includes(q) ||
          pr.categoryLabel.toLocaleLowerCase('tr').includes(q)
      ),
      articles: TECHNICAL_ARTICLES.filter(
        (a) =>
          a.title.toLocaleLowerCase('tr').includes(q) ||
          a.code.toLocaleLowerCase('tr').includes(q)
      ),
    };
  }, [query]);

  const handleDownloadSpec = (payload: DocModalPayload) => {
    const content = [
      'BIALINE CEPHE SİSTEM ÇÖZÜMLERİ - TEKNİK DOKÜMAN',
      '==================================================',
      `Doküman Adı : ${payload.title}`,
      `Sistem Kodu : ${payload.code}`,
      `Format      : ${payload.format}`,
      `Tarih       : 2025 Teknik Revizyon`,
      '',
      'Özet:',
      payload.summary,
      '',
      'Teknik Özellikler:',
      ...(payload.specs || [
        '• ISO 9001:2015 Kalite Yönetim Sistemi',
        '• CE 305/2011/EU Yapı Malzemeleri Yönetmeliği Uyumu',
        '• EN 13830 & EN 13501-1 Yangın ve Cephe Performans Normları',
      ]),
      '',
      'İletişim & Teknik Ofis:',
      'Mehmetçik Sk. Kat Plaza No:1/1 Kat:4 D:402 Bahçelievler / İstanbul',
      'Tel: +90 212 585 16 00 | Proje Masası: proje@bialine.com',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Bialine-${payload.code.replace(/[^a-zA-Z0-9-_]/g, '_')}-Teknik-Foy.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDocDownloaded(true);
  };

  const openDocModal = (payload: DocModalPayload) => {
    setDocDownloaded(false);
    setDocModal(payload);
  };

  return (
    <BialineUIContext.Provider
      value={{
        openSearch: () => setSearchOpen(true),
        openDocModal,
        openLegalModal: (type) => setLegalModal(type),
      }}
    >
      {children}

      {/* Global Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-primary-container/75 backdrop-blur-md p-4 pt-16 sm:pt-24"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-pure-white rounded-lg shadow-2xl border border-border-subtle overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border-subtle bg-canvas-light">
                <Search className="w-5 h-5 text-steel-accent shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Profil kodu (BKS-0001), sistem veya proje ara..."
                  className="w-full bg-transparent text-on-surface text-sm sm:text-base focus:outline-none placeholder:text-outline"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Aramayı kapat"
                  className="w-9 h-9 rounded-md flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
                {searchResults.solutions.length === 0 &&
                searchResults.products.length === 0 &&
                searchResults.projects.length === 0 &&
                searchResults.articles.length === 0 ? (
                  <div className="py-10 text-center text-on-surface-variant text-sm">
                    &ldquo;{query}&rdquo; için eşleşen kayıt bulunamadı. Farklı bir profil kodu veya sistem adı deneyin.
                  </div>
                ) : (
                  <>
                    {searchResults.solutions.length > 0 && (
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-steel-accent mb-2">
                          <Layers className="w-3.5 h-3.5" />
                          <span>Cephe Sistem Çözümleri</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {searchResults.solutions.map((s) => (
                            <Link
                              key={s.id}
                              href={`/cozumler/${s.id}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center justify-between p-2.5 rounded-md border border-border-subtle hover:border-steel-accent hover:bg-surface-container-low transition-colors"
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-on-surface truncate">
                                  {s.title}
                                </div>
                                <div className="text-xs text-on-surface-variant truncate">
                                  {s.code} · {s.kicker}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-steel-accent shrink-0 ml-2" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchResults.products.length > 0 && (
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-steel-accent mb-2">
                          <FileText className="w-3.5 h-3.5" />
                          <span>Uygulama Profilleri (146 Kesit)</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {searchResults.products.map((p) => (
                            <Link
                              key={p.id}
                              href={`/profiller?q=${encodeURIComponent(p.code)}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center justify-between p-2.5 rounded-md border border-border-subtle hover:border-steel-accent hover:bg-surface-container-low transition-colors"
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-on-surface font-mono truncate">
                                  {p.title}
                                </div>
                                <div className="text-xs text-on-surface-variant truncate">
                                  {p.subtitle}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-steel-accent shrink-0 ml-2" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchResults.projects.length > 0 && (
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-steel-accent mb-2">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>Referans Projeler</span>
                        </div>
                        <div className="space-y-2">
                          {searchResults.projects.map((pr) => (
                            <Link
                              key={pr.id}
                              href="/referanslar"
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center justify-between p-2.5 rounded-md border border-border-subtle hover:border-steel-accent hover:bg-surface-container-low transition-colors"
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-on-surface truncate">
                                  {pr.title}
                                </div>
                                <div className="text-xs text-on-surface-variant truncate">
                                  {pr.location} · {pr.categoryLabel}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-steel-accent shrink-0 ml-2" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchResults.articles.length > 0 && (
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-steel-accent mb-2">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Mühendislik Notları</span>
                        </div>
                        <div className="space-y-2">
                          {searchResults.articles.map((a) => (
                            <Link
                              key={a.id}
                              href="/#teknik-rehber"
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center justify-between p-2.5 rounded-md border border-border-subtle hover:border-steel-accent hover:bg-surface-container-low transition-colors"
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-on-surface truncate">
                                  {a.title}
                                </div>
                                <div className="text-xs text-on-surface-variant truncate">
                                  {a.code} · {a.kicker}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-steel-accent shrink-0 ml-2" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Technical Catalog / Spec Document Modal */}
      <AnimatePresence>
        {docModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary-container/75 backdrop-blur-md p-4"
            onClick={() => setDocModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-pure-white rounded-xl shadow-2xl border border-border-subtle overflow-hidden"
            >
              <div className="bg-primary-container text-pure-white p-6 flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-secondary-container">
                    {docModal.code} · {docModal.format}
                  </span>
                  <h3 className="text-xl font-bold mt-1">{docModal.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDocModal(null)}
                  aria-label="Kapat"
                  className="w-9 h-9 rounded-md flex items-center justify-center text-pale-steel hover:text-pure-white hover:bg-white/10 transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {docModal.summary}
                </p>

                <div className="bg-surface-container-low rounded-lg p-4 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-steel-accent">
                    Paket İçeriği & Standartlar
                  </div>
                  <ul className="space-y-1.5 text-xs text-on-surface">
                    {(
                      docModal.specs || [
                        '1:1 Ölçekli Mimari Profil Kesit Ölçüleri ve Toleransları',
                        'EN 13830 / EN 13501-1 Yangın & Rüzgar Yükü Parametreleri',
                        'Şantiye Uygulama, Ankraj ve Derz Detay Notları',
                      ]
                    ).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-steel-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {docDownloaded && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Teknik doküman cihazınıza indirildi.</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadSpec(docModal)}
                    className="flex-1 h-11 px-5 rounded-md bg-secondary hover:bg-steel-accent text-pure-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    <span>Teknik Föyü İndir</span>
                  </button>
                  <Link
                    href="/iletisim"
                    onClick={() => setDocModal(null)}
                    className="h-11 px-5 rounded-md border border-border-structural hover:border-steel-accent text-on-surface font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>Numune & DWG İste</span>
                    <ArrowRight className="w-4 h-4 text-steel-accent" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legal / KVKK Modal */}
      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary-container/75 backdrop-blur-md p-4"
            onClick={() => setLegalModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-pure-white rounded-xl shadow-2xl border border-border-subtle overflow-hidden"
            >
              <div className="p-6 border-b border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-2 text-on-surface">
                  <ShieldCheck className="w-5 h-5 text-steel-accent" />
                  <h3 className="text-lg font-bold">
                    {legalModal === 'kvkk'
                      ? 'KVKK Aydınlatma Metni'
                      : legalModal === 'gizlilik'
                      ? 'Gizlilik Politikası'
                      : 'Kullanım Koşulları'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  aria-label="Kapat"
                  className="w-9 h-9 rounded-md flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-3 text-sm text-on-surface-variant leading-relaxed">
                <p>
                  Bialine Cephe Sistem Çözümleri San. ve Tic. A.Ş. olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında proje teklifi, teknik keşif ve numune talepleriniz için paylaştığınız iletişim ve proje bilgilerinizi yalnızca mühendislik tekliflendirme süreçlerinin yürütülmesi amacıyla işlemekteyiz.
                </p>
                <p>
                  İlettiğiniz mimari DWG/PDF çizimler gizlilik taahhüdü altında korunmakta olup üçüncü taraflarla paylaşılmaz. Veri silme ve bilgi talepleriniz için info@bialine.com adresinden bize ulaşabilirsiniz.
                </p>
              </div>
              <div className="px-6 py-4 bg-canvas-light border-t border-border-subtle flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="h-10 px-6 rounded-md bg-primary-container hover:bg-slate-surface text-pure-white text-sm font-semibold transition-colors"
                >
                  Anladım
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BialineUIContext.Provider>
  );
}
