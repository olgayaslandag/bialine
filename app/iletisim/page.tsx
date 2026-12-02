'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  Home,
  ChevronRight,
  Zap,
  Building2,
  Cpu,
  Headphones,
  Mail,
  Navigation,
  ShieldCheck,
  Paperclip,
  UploadCloud,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Train,
  Car,
  GitBranch,
  Truck,
  Wrench,
  Flame,
  MessageCircle,
  Clock,
} from 'lucide-react';
import { HERO_IMAGES, CONTACT_FAQS } from '@/lib/bialine-data';
import { SafeImage } from '@/components/SafeImage';
import { useBialineUI } from '@/components/BialineUIContext';

const SYSTEM_OPTIONS = [
  { id: 'dekoratif', label: 'Dekoratif Söve', icon: Building2 },
  { id: 'aluminyum', label: 'Alüminyum Kompozit', icon: Cpu },
  { id: 'silikon_cam', label: 'Silikon Cam Cephe', icon: ShieldCheck },
  { id: 'seramik', label: 'Porselen Seramik', icon: Flame },
];

function ContactContent() {
  const searchParams = useSearchParams();
  const prefilledProduct = searchParams?.get('urun') || '';
  const { openLegalModal } = useBialineUI();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [selectedSystems, setSelectedSystems] = useState<string[]>([
    'dekoratif',
  ]);
  const [location, setLocation] = useState('');
  const [areaRange, setAreaRange] = useState('500-1500');
  const [fileName, setFileName] = useState('');
  const [details, setDetails] = useState(
    prefilledProduct
      ? `İlgilenilen Katalog Profili: ${prefilledProduct}\n`
      : ''
  );
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [formError, setFormError] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const toggleSystem = (id: string) => {
    setSelectedSystems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (fullName.trim().length < 2) {
      setFormError('Lütfen adınız ve soyadınızı eksiksiz girin.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('Lütfen geçerli bir telefon numarası girin.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    if (selectedSystems.length === 0) {
      setFormError('Lütfen en az bir cephe sistem çözümü seçin.');
      return;
    }
    if (!location.trim()) {
      setFormError('Lütfen proje ili / bölgesini belirtin.');
      return;
    }
    if (!kvkkAccepted) {
      setFormError('Devam etmek için KVKK Aydınlatma Metni onayı gereklidir.');
      return;
    }

    setShowSuccessModal(true);
  };

  const resetForm = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setCompany('');
    setSelectedSystems(['dekoratif']);
    setLocation('');
    setAreaRange('500-1500');
    setFileName('');
    setDetails('');
    setKvkkAccepted(false);
    setShowSuccessModal(false);
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO SECTION */}
      <section className="relative w-full bg-primary-container text-on-primary overflow-hidden pb-24 pt-28">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 75% 20%, #5bb8fe 0%, transparent 45%), radial-gradient(circle at 10% 80%, #0369a1 0%, transparent 40%)',
          }}
        />
        <div className="relative max-w-[1380px] mx-auto px-6 lg:px-20">
          <nav
            aria-label="Ekmek Kırıntısı"
            className="flex items-center gap-1.5 text-pale-steel mb-6 text-[12px] font-semibold"
          >
            <Link
              href="/"
              className="hover:text-pure-white transition-colors flex items-center gap-1"
            >
              <Home className="w-4 h-4" />
              <span>Ana Sayfa</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-40" />
            <span className="text-secondary-container">
              İletişim & Proje Teklifi
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-sm bg-white/10 backdrop-blur-md">
                <Wrench className="w-3.5 h-3.5 text-secondary-container" />
                <span className="text-[11px] font-bold tracking-widest text-secondary-container uppercase">
                  Mühendislik & Şantiye Desteği
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] lg:leading-[66px] font-bold text-pure-white tracking-[-0.03em] text-balance">
                Bizimle İletişime Geçin &{' '}
                <span className="text-secondary-container">Proje Teklifi</span>{' '}
                Alın
              </h1>
              <p className="text-[16px] lg:text-[18px] leading-[28px] text-pale-steel max-w-2xl mt-1">
                Şantiye keşfi, teknik danışmanlık, birebir numune ve metraj
                bazlı net bütçelendirme için cephe mimarları ve statik
                uzmanlarımız projenize hazır.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end">
              <div className="bg-slate-surface/90 backdrop-blur-md p-4 rounded-xl shadow-xl w-full max-w-xs border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-pale-steel uppercase">
                    Ortalama Dönüş Süresi
                  </span>
                  <Zap className="w-4 h-4 text-secondary-container" />
                </div>
                <div className="text-[22px] font-bold text-pure-white flex items-baseline gap-1.5 tabular-nums">
                  <span>&lt; 4</span>
                  <span className="text-[13px] font-normal text-pale-steel">
                    İş Saati İçinde
                  </span>
                </div>
                <p className="text-[13px] text-pale-steel/80 mt-1">
                  Ön statik ve metraj analizi doğrudan proje masasına aktarılır.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTACT ESSENTIALS TILES */}
      <section className="relative z-10 -mt-10 max-w-[1380px] mx-auto px-6 lg:px-20 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-xl border border-border-subtle flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container-low text-steel-accent flex items-center justify-center mb-4">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-steel-accent uppercase tracking-wider">
                Genel Merkez Ofis
              </span>
              <h3 className="text-[18px] font-bold text-on-surface mt-1 mb-2">
                Bahçelievler / İstanbul
              </h3>
              <p className="text-[13px] text-on-surface-variant">
                Mehmetçik Sk. Kat Plaza No:1/1 Kat: 4 Daire: 402, 34180
                Bahçelievler
              </p>
            </div>
            <div className="mt-4 pt-2 flex items-center gap-1.5 text-[12px] font-semibold text-secondary">
              <Navigation className="w-4 h-4" />
              <a href="#harita-bolumu" className="hover:underline">
                Haritada İncele
              </a>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-xl border border-border-subtle flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container-low text-steel-accent flex items-center justify-center mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-steel-accent uppercase tracking-wider">
                Üretim & İşleme
              </span>
              <h3 className="text-[18px] font-bold text-on-surface mt-1 mb-2">
                Hadımköy Sanayi Tesisi
              </h3>
              <p className="text-[13px] text-on-surface-variant">
                İleri CNC Kompozit ve Alüminyum İşleme Sahası, Lojistik ve
                İskele Dağıtım Merkezi
              </p>
            </div>
            <div className="mt-4 pt-2 flex items-center gap-1.5 text-[12px] font-semibold text-secondary">
              <ShieldCheck className="w-4 h-4" />
              <span>ISO 9001:2015 Belgeli</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-xl border border-border-subtle flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container-low text-steel-accent flex items-center justify-center mb-4">
                <Headphones className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-steel-accent uppercase tracking-wider">
                Hızlı Hat & WhatsApp
              </span>
              <h3 className="text-[18px] font-bold text-on-surface mt-1 mb-2">
                Doğrudan İletişim
              </h3>
              <div className="flex flex-col gap-1.5 text-[13px] text-on-surface-variant">
                <a
                  href="tel:+902125851600"
                  className="hover:text-steel-accent transition-colors font-semibold text-on-surface tabular-nums"
                >
                  Tel: +90 212 585 16 00
                </a>
                <a
                  href="https://wa.me/905382713298"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-steel-accent transition-colors flex items-center gap-1.5 tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Şantiye Destek: +90 538 271 32 98</span>
                </a>
              </div>
            </div>
            <div className="mt-4 pt-2 flex items-center gap-1.5 text-[12px] font-semibold text-steel-accent">
              <Clock className="w-4 h-4" />
              <span>Hatlar Açık (08:30 - 18:30)</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-xl border border-border-subtle flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container-low text-steel-accent flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-steel-accent uppercase tracking-wider">
                İhale & Şartname
              </span>
              <h3 className="text-[18px] font-bold text-on-surface mt-1 mb-2">
                E-Posta Masaları
              </h3>
              <div className="flex flex-col gap-1.5 text-[13px] text-on-surface-variant">
                <a
                  href="mailto:info@bialine.com"
                  className="hover:text-steel-accent transition-colors"
                >
                  Genel: info@bialine.com
                </a>
                <a
                  href="mailto:proje@bialine.com"
                  className="hover:text-steel-accent transition-colors font-semibold text-on-surface"
                >
                  İhale: proje@bialine.com
                </a>
              </div>
            </div>
            <div className="mt-4 pt-2 flex items-center gap-1.5 text-[12px] font-semibold text-secondary">
              <Paperclip className="w-4 h-4" />
              <span>DWG / Revit Kabul Edilir</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FORM & SITE SURVEY PIPELINE */}
      <section
        className="max-w-[1380px] mx-auto px-6 lg:px-20 py-20 w-full"
        id="teklif-al"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: QUOTE FORM */}
          <div className="lg:col-span-7 bg-surface-container-lowest p-6 lg:p-10 rounded-xl shadow-xl border border-border-subtle">
            <div className="flex flex-col gap-1 mb-6">
              <div className="flex items-center gap-2 text-[11px] font-bold text-on-surface-variant">
                <span className="font-mono text-steel-accent uppercase">
                  Form Kodu: PRJ-2025
                </span>
                <span aria-hidden="true">·</span>
                <span>Gizlilik Korumalı</span>
              </div>
              <h2 className="text-[28px] lg:text-[30px] font-bold text-on-surface mt-1">
                Mimari Proje Teklif & Numune Formu
              </h2>
              <p className="text-[15px] text-on-surface-variant">
                Aşağıdaki form üzerinden binanızın veya mimari projenizin
                detaylarını paylaşarak 24 saat içinde teknik keşif ve anahtar
                teslim cephe uygulama teklifi alabilirsiniz.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {formError && (
                <div className="p-3 rounded-md bg-error-container text-on-error-container text-xs font-medium">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="fullName"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    Adınız Soyadınız *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Örn: Mimar Selim Yılmaz"
                    className="w-full h-11 px-3.5 bg-canvas-light text-on-surface rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-white text-[15px]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="phoneNumber"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    Telefon Numarası *
                  </label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+90 5XX XXX XX XX"
                    className="w-full h-11 px-3.5 bg-canvas-light text-on-surface rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-white text-[15px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="emailAddr"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    E-Posta Adresi *
                  </label>
                  <input
                    id="emailAddr"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="adiniz@mimarlik.com"
                    className="w-full h-11 px-3.5 bg-canvas-light text-on-surface rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-white text-[15px]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="companyName"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    Firma / Kurum Adı
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Örn: Arteks İnşaat & Mimarlık"
                    className="w-full h-11 px-3.5 bg-canvas-light text-on-surface rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-white text-[15px]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <div className="flex items-center justify-between text-[12px] font-semibold text-on-surface">
                  <span>İlgilenilen Cephe Sistem Çözümü *</span>
                  <span className="text-[11px] font-bold text-steel-accent">
                    Çoklu Seçilebilir
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SYSTEM_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const checked = selectedSystems.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleSystem(opt.id)}
                        className={`p-3 rounded-lg flex flex-col items-center justify-center text-center transition-all border ${
                          checked
                            ? 'bg-surface-container border-steel-accent text-steel-accent'
                            : 'bg-canvas-light border-border-subtle text-on-surface-variant hover:bg-surface-container-low'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                        <span className="text-[11px] font-bold mt-1.5 leading-tight">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="projectLocation"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    Proje İli / Bölgesi *
                  </label>
                  <input
                    id="projectLocation"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Örn: Kadıköy, İstanbul"
                    className="w-full h-11 px-3.5 bg-canvas-light text-on-surface rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-white text-[15px]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="projectArea"
                    className="text-[12px] font-semibold text-on-surface"
                  >
                    Tahmini Metraj (m²)
                  </label>
                  <select
                    id="projectArea"
                    value={areaRange}
                    onChange={(e) => setAreaRange(e.target.value)}
                    className="w-full h-11 px-3.5 bg-canvas-light text-on-surface rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-white text-[15px]"
                  >
                    <option value="below500">
                      500 m² altı (Butik Konut / Villa)
                    </option>
                    <option value="500-1500">
                      500 m² - 1.500 m² (Orta Ölçek)
                    </option>
                    <option value="1500-5000">
                      1.500 m² - 5.000 m² (Ticari / Rezidans)
                    </option>
                    <option value="above5000">
                      5.000 m² ve üzeri (Mega Şantiye / Kentsel Dönüşüm)
                    </option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1 pt-1">
                <div className="flex items-center justify-between text-[12px] font-semibold text-on-surface">
                  <span>Mimari Çizim / Cephe Görseli Yükle</span>
                  <span className="text-[11px] font-bold text-on-surface-variant">
                    DWG, PDF, ZIP (Maks 35 MB)
                  </span>
                </div>
                <label className="relative group p-6 rounded-xl bg-canvas-light hover:bg-surface-container border border-dashed border-border-structural transition-all flex flex-col items-center justify-center text-center cursor-pointer">
                  <input
                    type="file"
                    accept=".dwg,.dxf,.pdf,.zip,.rar,.png,.jpg,.jpeg"
                    onChange={(e) =>
                      setFileName(e.target.files?.[0]?.name || '')
                    }
                    className="sr-only"
                  />
                  <div className="w-12 h-12 rounded-full bg-surface-container-high text-steel-accent flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <p className="text-[14px] font-semibold text-on-surface">
                    Mimari kesit veya DWG projenizi seçin
                  </p>
                  <p className="text-[13px] text-on-surface-variant mt-0.5">
                    {fileName
                      ? `Seçilen dosya: ${fileName}`
                      : 'veya cihazınızdan dosya yükleyin'}
                  </p>
                </label>
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="projectDetails"
                  className="text-[12px] font-semibold text-on-surface"
                >
                  Proje Notları & Özel Teknik Şartname
                </label>
                <textarea
                  id="projectDetails"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Örn: Rüzgâr yükü hesabı gerektiren 18 katlı kule projesi, A2 yanmazlık sınıfı talep edilmektedir..."
                  className="w-full p-3.5 bg-canvas-light text-on-surface rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-white text-[15px]"
                />
              </div>

              <div className="flex items-start gap-3 pt-1">
                <input
                  id="kvkkCheck"
                  type="checkbox"
                  checked={kvkkAccepted}
                  onChange={(e) => setKvkkAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-steel-accent cursor-pointer"
                />
                <label
                  htmlFor="kvkkCheck"
                  className="text-[13px] text-on-surface-variant cursor-pointer"
                >
                  Bialine Mühendislik&apos;in{' '}
                  <button
                    type="button"
                    onClick={() => openLegalModal('kvkk')}
                    className="text-steel-accent underline hover:text-secondary"
                  >
                    KVKK Aydınlatma Metni
                  </button>
                  &apos;ni okudum, kişisel verilerimin teklif ve numune süreci
                  kapsamında işlenmesini onaylıyorum.
                </label>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <button
                  type="submit"
                  className="h-12 px-8 bg-slate-surface text-pure-white hover:bg-steel-accent text-[14px] font-semibold rounded-sm transition-all flex items-center gap-2 shadow-lg group"
                >
                  <span>Teklif & Numune Talep Et</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="hidden sm:flex items-center gap-2 text-on-surface-variant text-[11px] font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>%100 Ücretsiz Keşif & Numune</span>
                </div>
              </div>
            </form>
          </div>

          {/* RIGHT: MAP & SITE SURVEY TIMELINE */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div
              className="bg-surface-container-lowest p-6 rounded-xl shadow-xl border border-border-subtle flex flex-col gap-4"
              id="harita-bolumu"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-steel-accent uppercase tracking-wider">
                    Konum Bilgisi
                  </span>
                  <h3 className="text-[18px] font-bold text-on-surface">
                    Merkez Ofis Koordinatları
                  </h3>
                </div>
                <a
                  href="https://maps.google.com/?q=Bahcelievler+Istanbul+Bialine"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 px-3 rounded-sm bg-surface-container-high hover:bg-secondary hover:text-pure-white transition-colors text-steel-accent text-[11px] font-bold flex items-center gap-1"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Yol Tarifi Al</span>
                </a>
              </div>

              <div className="relative w-full h-64 rounded-lg overflow-hidden shadow-sm bg-slate-surface">
                <SafeImage
                  src={HERO_IMAGES.contactMap}
                  alt="Bahçelievler İstanbul Merkez Ofis Haritası"
                  fallbackLabel="41.0028° N, 28.8624° E · Bahçelievler, İstanbul"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-slate-surface/90 backdrop-blur-md p-3 rounded-lg text-pure-white flex items-center justify-between shadow-lg">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-pure-white" />
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold text-pure-white leading-tight">
                        Bialine Cephe Çözümleri
                      </p>
                      <p className="font-mono text-[11px] text-pale-steel tabular-nums">
                        41.0028° N, 28.8624° E · Kat Plaza D:402
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 text-[13px] text-on-surface-variant">
                <div className="flex items-center gap-1.5">
                  <Train className="w-4 h-4 text-steel-accent shrink-0" />
                  <span>Metrobüs & Metroya 450m</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Car className="w-4 h-4 text-steel-accent shrink-0" />
                  <span>Misafir Otoparkı Mevcut</span>
                </div>
              </div>
            </div>

            {/* 4-STEP TIMELINE */}
            <div className="bg-primary-container text-on-primary p-6 lg:p-8 rounded-xl shadow-xl flex flex-col gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-white/10 text-secondary-container text-[11px] font-bold tracking-widest uppercase mb-2">
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>Mühendislik Akışı</span>
                </div>
                <h3 className="text-[22px] font-bold text-pure-white">
                  Şantiye & İmalat Sürecimiz Nasıl İşler?
                </h3>
                <p className="text-[13px] text-pale-steel mt-1">
                  Bialine ile cephe iş birlikleri hassas toleranslar ve net bir
                  zaman çizelgesiyle yönetilir:
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {[
                  {
                    step: '01',
                    title: 'Mimari Proje Analizi',
                    desc: 'DWG/BIM modelleri incelenerek rüzgâr yükü, ısı köprüleri ve profil taşıyıcı akslar belirlenir.',
                  },
                  {
                    step: '02',
                    title: 'Yerinde Keşif & Kesit Sunumu',
                    desc: 'Önerilen 1:1 profil kesitleri ve cephe kaplama dokuları keşif ekibimizce projenizde sunulur.',
                  },
                  {
                    step: '03',
                    title: 'Statik Rapor & Sabit Bütçelendirme',
                    desc: 'EN 13830 normlarına uygun mühendislik raporu ile kur garantili şeffaf fiyatlandırma verilir.',
                  },
                  {
                    step: '04',
                    title: 'Hadımköy İmalat & Şantiye Montajı',
                    desc: 'CNC tesislerimizde milimetrik kesilen paneller kendi uzman iskele ve montaj ekiplerimizce uygulanır.',
                    highlight: true,
                  },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <div
                      className={`w-8 h-8 rounded-full text-[12px] font-bold flex items-center justify-center shrink-0 tabular-nums ${
                        item.highlight
                          ? 'bg-secondary text-pure-white'
                          : 'bg-slate-surface text-secondary-container'
                      }`}
                    >
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-[16px] font-bold text-pure-white">
                        {item.title}
                      </h4>
                      <p className="text-[13px] text-pale-steel mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-lg bg-white/5 flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-secondary-container shrink-0" />
                <div className="text-pale-steel text-[13px]">
                  <strong className="text-pure-white">
                    10 Yıl Sistem Garantisi:
                  </strong>{' '}
                  Tüm cephe ve ankraj bileşenlerinde paslanmazlık ve
                  sızdırmazlık taahhüdü.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <section className="bg-surface-container-low py-20 w-full">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold text-steel-accent uppercase tracking-widest">
              Merak Edilenler
            </span>
            <h2 className="text-3xl lg:text-[40px] font-bold text-on-surface mt-1">
              Sıkça Sorulan Sorular
            </h2>
            <p className="text-[15px] text-on-surface-variant mt-2">
              Teklif alma süreci, mimari numune talepleri ve şantiye
              operasyonlarımız hakkında en çok yöneltilen sorular.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONTACT_FAQS.map((faq, idx) => (
              <div
                key={faq.question}
                className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-border-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-full bg-surface-container-high text-steel-accent flex items-center justify-center mb-3 text-xs font-bold tabular-nums">
                    0{idx + 1}
                  </div>
                  <h3 className="text-[18px] leading-[26px] font-bold text-on-surface mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    {faq.answer}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-border-subtle text-steel-accent text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  {idx === 0 && <Truck className="w-4 h-4" />}
                  {idx === 1 && <Wrench className="w-4 h-4" />}
                  {idx === 2 && <Flame className="w-4 h-4" />}
                  <span>{faq.badge}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Confirmation Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-surface/75 backdrop-blur-md p-4"
            onClick={resetForm}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface-container-lowest max-w-md w-full p-8 rounded-xl shadow-2xl flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-surface-container-low text-steel-accent flex items-center justify-center mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold text-on-surface mb-1">
                Talebiniz Alındı
              </h3>
              <p className="text-[15px] text-on-surface-variant mb-6">
                Proje detaylarınız ve mimari çizimleriniz teknik ofisimize
                ulaştı. 4 iş saati içinde statik departmanımız sizinle temasa
                geçecektir.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="h-11 px-8 bg-slate-surface text-pure-white hover:bg-steel-accent text-[14px] font-semibold rounded-sm transition-all"
              >
                Tamamdır
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface flex items-center justify-center text-sm text-on-surface-variant">
          İletişim sayfası yükleniyor...
        </div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
