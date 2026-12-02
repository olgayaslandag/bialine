'use client';

import React from 'react';
import Link from 'next/link';
import {
  Home,
  ChevronRight,
  Building2,
  Cpu,
  ShieldCheck,
  ArrowRight,
  Award,
  Flame,
  Ruler,
  Clock,
  PenTool,
  Phone,
  Mail,
  Download,
  Headphones,
  Landmark,
} from 'lucide-react';
import {
  HERO_IMAGES,
  ABOUT_MILESTONES,
  ABOUT_BENTO,
  CERTIFICATIONS,
  MANAGEMENT_TEAM,
} from '@/lib/bialine-data';
import { SafeImage } from '@/components/SafeImage';
import { useBialineUI } from '@/components/BialineUIContext';

export default function AboutPage() {
  const { openDocModal } = useBialineUI();

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO SUBPAGE BANNER */}
      <section className="relative w-full bg-primary-container text-on-primary overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity"
          style={{ backgroundImage: `url('${HERO_IMAGES.about}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-primary-container/80 to-transparent" />
        <div className="relative max-w-[1380px] mx-auto px-6 lg:px-20 pt-28 pb-16 flex flex-col justify-end min-h-[440px]">
          <nav
            aria-label="Ekmek Kırıntısı"
            className="flex items-center gap-1.5 text-[12px] font-semibold tracking-wider text-pale-steel mb-6"
          >
            <Link
              href="/"
              className="hover:text-pure-white transition-colors flex items-center gap-1"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Ana Sayfa</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-pale-steel/50" />
            <span className="text-pale-steel/80">Kurumsal</span>
            <ChevronRight className="w-3.5 h-3.5 text-pale-steel/50" />
            <span className="text-secondary-container font-semibold">
              Hakkımızda
            </span>
          </nav>

          <div className="max-w-4xl flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-secondary/20 text-secondary-container w-fit text-[11px] font-bold tracking-widest uppercase">
              <Building2 className="w-3.5 h-3.5" />
              <span>Bialine Cephe Mühendisliği ve İmalat Sanayi</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] lg:leading-[66px] font-bold text-pure-white tracking-[-0.03em] text-balance">
              2005&apos;ten Bugüne Cephe Mühendisliğinde{' '}
              <span className="text-secondary-container">Güven ve Estetik</span>
            </h1>
            <p className="text-[16px] lg:text-[18px] leading-[28px] lg:leading-[30px] text-pale-steel max-w-2xl mt-1">
              Mimari vizyonları milimetrik mühendislik hesapları ve gelişmiş
              endüstriyel üretim gücüyle kalıcı yapılara dönüştürüyoruz. Şehrin
              siluetine değer katan yüksek performanslı cephe çözümleri
              üretiyoruz.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-6 border-t border-white/10">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-pale-steel block">
                Sektörel Deneyim
              </span>
              <div className="text-3xl lg:text-[40px] font-bold text-pure-white tabular-nums">
                20+{' '}
                <span className="text-[13px] font-normal text-secondary-container">
                  Yıl
                </span>
              </div>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-pale-steel block">
                Tamamlanan Proje
              </span>
              <div className="text-3xl lg:text-[40px] font-bold text-pure-white tabular-nums">
                500+{' '}
                <span className="text-[13px] font-normal text-secondary-container">
                  Yapı
                </span>
              </div>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-pale-steel block">
                Kapalı Üretim Alanı
              </span>
              <div className="text-3xl lg:text-[40px] font-bold text-pure-white tabular-nums">
                3.500{' '}
                <span className="text-[13px] font-normal text-secondary-container">
                  m²
                </span>
              </div>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-pale-steel block">
                Sertifikalı Kalite
              </span>
              <div className="text-3xl lg:text-[40px] font-bold text-pure-white tabular-nums">
                %100{' '}
                <span className="text-[13px] font-normal text-secondary-container">
                  EN Standartı
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ŞİRKET TARİHÇESİ & KİLOMETRE TAŞLARI */}
      <section className="w-full bg-pure-white py-20 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-14">
            <div className="max-w-xl">
              <span className="text-[11px] font-bold text-steel-accent uppercase tracking-widest">
                Kurumsal Gelişim
              </span>
              <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface mt-1 text-balance">
                Mükemmellik Yolculuğumuz ve Kilometre Taşları
              </h2>
            </div>
            <p className="text-[15px] leading-[24px] text-on-surface-variant max-w-md">
              Yirmi yılı aşkın serüvenimizde her adımı teknolojik yatırımlar,
              sertifikasyonlar ve artan mühendislik kabiliyetimizle pekiştirdik.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_MILESTONES.map((m) => (
              <div
                key={m.year}
                className={`group flex flex-col p-6 rounded-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                  m.dark
                    ? 'bg-primary-container text-on-primary'
                    : 'bg-surface border border-border-subtle'
                }`}
              >
                <div
                  className={`flex items-center justify-between pb-3 border-b ${
                    m.dark ? 'border-white/10' : 'border-border-subtle'
                  }`}
                >
                  <span
                    className={`text-3xl font-bold tabular-nums ${
                      m.dark
                        ? 'text-secondary-container'
                        : m.accent === 'secondary'
                        ? 'text-secondary'
                        : 'text-steel-accent'
                    }`}
                  >
                    {m.year}
                  </span>
                  {m.year === '2005' && (
                    <Landmark className="w-7 h-7 text-steel-accent" />
                  )}
                  {m.year === '2012' && (
                    <Cpu className="w-7 h-7 text-secondary" />
                  )}
                  {m.year === '2018' && (
                    <ShieldCheck className="w-7 h-7 text-steel-accent" />
                  )}
                  {m.year === '2023+' && (
                    <Building2 className="w-7 h-7 text-secondary-container" />
                  )}
                </div>
                <h3
                  className={`text-[18px] font-bold mt-4 mb-2 ${
                    m.dark ? 'text-pure-white' : 'text-on-surface'
                  }`}
                >
                  {m.title}
                </h3>
                <p
                  className={`text-[13px] leading-[20px] ${
                    m.dark ? 'text-pale-steel' : 'text-on-surface-variant'
                  }`}
                >
                  {m.description}
                </p>
                <div
                  className={`mt-auto pt-4 flex items-center gap-2 text-[11px] font-bold tracking-wider ${
                    m.dark
                      ? 'text-secondary-container'
                      : m.accent === 'secondary'
                      ? 'text-secondary'
                      : 'text-steel-accent'
                  }`}
                >
                  <span>{m.tag}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ÜRETİM VE MÜHENDİSLİK GÜCÜMÜZ (BENTO GRID) */}
      <section className="w-full bg-canvas-light py-20 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="max-w-2xl mb-14">
            <span className="text-[11px] font-bold text-steel-accent uppercase tracking-widest">
              Entegre İmalat & Teknik Altyapı
            </span>
            <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface mt-1">
              Üretim ve Mühendislik Gücümüz
            </h2>
            <p className="text-[15px] leading-[24px] text-on-surface-variant mt-2">
              Bialine, yalnızca cephe elemanı üreten bir imalatçı değil; tasarım
              aşamasından şantiye montajına kadar tüm döngüyü kendi bünyesinde
              yöneten entegre bir mühendislik kuruluşudur.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {ABOUT_BENTO.map((item) => (
              <div
                key={item.title}
                className={`${item.span} bg-pure-white rounded-sm overflow-hidden shadow-sm border border-border-subtle flex flex-col justify-between group`}
              >
                <div className={`relative ${item.height} overflow-hidden bg-slate-surface`}>
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    fallbackLabel={item.title}
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 backdrop-blur-md bg-slate-surface/90 px-3 py-1.5 rounded-sm text-pure-white flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-secondary-container" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  {item.meta && (
                    <div className="text-[11px] font-bold text-steel-accent mb-2 tracking-wider">
                      {item.meta}
                    </div>
                  )}
                  <h3 className="text-[22px] leading-[30px] font-bold text-on-surface mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[24px] text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. KALİTE VE STANDARTLARIMIZ */}
      <section className="w-full bg-pure-white py-20 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold text-steel-accent uppercase tracking-widest">
              Sertifikasyon & Akreditasyon
            </span>
            <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface mt-1">
              Belgelenmiş Uluslararası Standartlar
            </h2>
            <p className="text-[15px] leading-[24px] text-on-surface-variant mt-2">
              Ürünlerimizin her partisi laboratuvar ortamında mekanik darbe,
              rüzgar basıncı, su sızdırmazlık ve yangın testlerinden geçirilir.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="p-8 bg-canvas-light rounded-sm flex flex-col items-center text-center group hover:bg-surface-container-high transition-colors border border-border-subtle"
              >
                <div className="w-16 h-16 rounded-full bg-pure-white shadow-sm flex items-center justify-center text-steel-accent mb-4 group-hover:scale-110 transition-transform">
                  {cert.icon === 'award' && <Award className="w-8 h-8" />}
                  {cert.icon === 'shield' && <ShieldCheck className="w-8 h-8" />}
                  {cert.icon === 'building' && <Building2 className="w-8 h-8" />}
                  {cert.icon === 'flame' && <Flame className="w-8 h-8" />}
                </div>
                <span className="text-[11px] font-bold text-steel-accent uppercase tracking-wider mb-1">
                  {cert.category}
                </span>
                <h3 className="text-[18px] font-bold text-on-surface">
                  {cert.title}
                </h3>
                <p className="text-[13px] leading-[20px] text-on-surface-variant mt-2">
                  {cert.description}
                </p>
                <div className="mt-4 pt-3 border-t border-border-subtle w-full font-mono text-[11px] font-bold text-on-surface-variant/80">
                  {cert.code}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DEĞERLERİMİZ & TEKNİK YÖNETİM KADROSU */}
      <section className="w-full bg-primary-container text-on-primary py-20 lg:py-24 relative overflow-hidden">
        <div className="relative max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-6">
              <span className="text-[11px] font-bold text-secondary-container uppercase tracking-widest">
                Kurumsal Değerlerimiz
              </span>
              <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-pure-white mt-1 text-balance">
                Yapılara Kimlik Kazandıran İlkelerimiz
              </h2>
              <p className="text-[15px] leading-[24px] text-pale-steel mt-3">
                Her projede yalnızca teknik şartnameye uymakla kalmıyoruz;
                mimarın estetik vizyonunu mühendislik titizliğimizle koruyarak
                geleceğe miras yapılar bırakıyoruz.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="p-6 rounded-sm bg-slate-surface/70 border border-white/10 flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-secondary/30 flex items-center justify-center text-secondary-container shrink-0">
                  <Ruler className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-pure-white mb-1">
                    Mühendislik Titizliği
                  </h3>
                  <p className="text-[13px] leading-[20px] text-pale-steel">
                    Tasarım fazından montaj kılavuzuna kadar her bağlantı
                    elemanını statik simülasyonlarla hesaplar, sıfır hata
                    toleransıyla uygularız.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-sm bg-slate-surface/70 border border-white/10 flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-secondary/30 flex items-center justify-center text-secondary-container shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-pure-white mb-1">
                    Zamanında Teslimat Güvencesi
                  </h3>
                  <p className="text-[13px] leading-[20px] text-pale-steel">
                    Şantiye takvimlerinin hayati önemini biliyoruz; güçlü
                    hammadde stoğumuz ve seri üretim gücümüzle taahhüt edilen
                    tarihte teslim ederiz.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-sm bg-slate-surface/70 border border-white/10 flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-secondary/30 flex items-center justify-center text-secondary-container shrink-0">
                  <PenTool className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-pure-white mb-1">
                    Özgün Mimari Çözümler
                  </h3>
                  <p className="text-[13px] leading-[20px] text-pale-steel">
                    Standart kalıplara bağlı kalmadan her projeye özel söve,
                    profil, harpuşta ve seramik alt taşıyıcı konstrüksiyonları
                    tasarlarız.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Management Team */}
          <div className="pt-12 border-t border-white/10">
            <div className="mb-8">
              <h3 className="text-[22px] font-bold text-pure-white">
                Teknik Yönetim & Baş Mühendislik
              </h3>
              <p className="text-[13px] text-pale-steel">
                Saha ve fabrikayı koordine eden uzman kadromuz
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MANAGEMENT_TEAM.map((member) => (
                <div
                  key={member.name}
                  className="bg-slate-surface/50 p-6 rounded-sm border border-white/10 flex items-center gap-4"
                >
                  <div className="w-16 h-16 rounded-sm bg-white/10 overflow-hidden shrink-0">
                    <SafeImage
                      src={member.image}
                      alt={member.name}
                      fallbackLabel={member.name}
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h4 className="text-[18px] font-bold text-pure-white truncate">
                      {member.name}
                    </h4>
                    <span className="text-[11px] font-bold text-secondary-container uppercase tracking-wider">
                      {member.role}
                    </span>
                    <span className="text-[13px] text-pale-steel mt-1">
                      {member.bio}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="w-full bg-pure-white py-20 lg:py-24 border-b border-border-subtle">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-20">
          <div className="relative bg-canvas-light rounded-sm p-8 lg:p-16 overflow-hidden shadow-sm border border-border-subtle">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-steel-accent via-secondary to-secondary-container" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 flex flex-col gap-3">
                <div className="inline-flex items-center gap-2 text-steel-accent text-[11px] font-bold uppercase tracking-widest">
                  <Headphones className="w-4 h-4" />
                  <span>Teknik Danışmanlık ve Keşif</span>
                </div>
                <h2 className="text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface text-balance">
                  Projeleriniz İçin Teknik Keşif ve Numune İsteyin
                </h2>
                <p className="text-[16px] lg:text-[18px] leading-[28px] text-on-surface-variant max-w-2xl">
                  Mimari projelerinizin cephe detayları, rüzgar simülasyonları ve
                  malzeme numuneleri için uzman mühendislerimizle hemen
                  iletişime geçin. Şantiye keşfi ve CAD profil çizim desteğimiz
                  ücretsizdir.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <Link
                  href="/iletisim#teklif-al"
                  className="inline-flex items-center justify-center gap-2 px-6 h-12 bg-primary-container hover:bg-slate-surface text-pure-white text-[14px] font-semibold rounded-sm transition-all shadow-md"
                >
                  <Ruler className="w-5 h-5" />
                  <span>Teknik Keşif & Numune İste</span>
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openDocModal({
                      title: '2025 Cephe Sistemleri Kataloğu (PDF)',
                      code: 'BL-KAT-2025',
                      format: 'PDF',
                      summary:
                        'Tüm söve, harpuşta, kat silmesi, alüminyum kompozit ve seramik cephe kesitlerini içeren 2025 yılı teknik kataloğu.',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 h-12 bg-pure-white hover:bg-canvas-light text-on-surface border border-border-structural text-[14px] font-semibold rounded-sm transition-all shadow-sm hover:border-steel-accent"
                >
                  <Download className="w-5 h-5 text-steel-accent" />
                  <span>2025 Cephe Kataloğunu İndir (PDF)</span>
                </button>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4 text-on-surface-variant text-[13px]">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-steel-accent" />
                <span>Doğrudan Mühendislik Hattı: </span>
                <a
                  href="tel:+902125851600"
                  className="font-semibold text-on-surface hover:text-steel-accent transition-colors tabular-nums"
                >
                  +90 212 585 16 00
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-steel-accent" />
                <span>Hızlı Proje Gönderimi: </span>
                <a
                  href="mailto:info@bialine.com"
                  className="font-semibold text-on-surface hover:text-steel-accent transition-colors"
                >
                  info@bialine.com
                </a>
              </div>
              <div className="text-steel-accent text-[11px] font-bold tracking-wider uppercase">
                24 SAAT İÇİNDE DÖNÜŞ GARANTİSİ
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
