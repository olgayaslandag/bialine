export const BIALINE_LOGO_URL =
  'https://bialine.com/wp-content/uploads/2020/08/bialine-beyaz-transparan.png';

export const HERO_IMAGES = {
  home: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbvTV7QrzT8JjkEV3M63FE5hrUgvPX2dC0jhGXWRZtjHeXPgCve4koXSpn0wKL8zYRwJVb9jBZYoI3BBQaMmQqrFEmhT8SUQixB8Eo0Tl5IQni8WAQ1q4bsS1hAws89r-taLJi0tPFvRiZ9_z9KHtLzvqpfuGWMS3mdCFa9zkt_awOw1Kc-nw-z833fRfaq8TqWLOGOJs0t1U8196SsCe6ap98YkCoKqPafguEPDgu',
  about:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDdwu63gQNBgnQtyTkXDGxNFVb-IRm9eY8HrdPi45vV9h8jKFGDpxV3k-LD20ZbymtR1yTdYZZJEZSMMbub4xzJkA9JvzZb-8rMbGHoW12xqXIXxsLl8XbLhxkm1YoRQbMBYDVJks7R50Jvd-wHj8UuWtb54iej_hMwgMZ1LTwEUuQSTeDUBYS_TLN9RFP0cLLlTiIzrNG1YzpAHHl0eVLVBvZ2Dl77YNV1ua3tZR3m',
  references:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBbvTV7QrzT8JjkEV3M63FE5hrUgvPX2dC0jhGXWRZtjHeXPgCve4koXSpn0wKL8zYRwJVb9jBZYoI3BBQaMmQqrFEmhT8SUQixB8Eo0Tl5IQni8WAQ1q4bsS1hAws89r-taLJi0tPFvRiZ9_z9KHtLzvqpfuGWMS3mdCFa9zkt_awOw1Kc-nw-z833fRfaq8TqWLOGOJs0t1U8196SsCe6ap98YkCoKqPafguEPDgu',
  villaShowcase:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAohI4TXD960ymtRNCKzXRiGB1OBcLMOT1hTQqvlX0QA4tjwtTPQUZ06Wm7tEsyZHvZcf_IImoPDtVfxyLsB2p3Oz3lyaBNUae2jRh_6iZWgM18t9n_WU77k5oNWSnQY_lSARwy-CrmjDIhK3vfi7ZP7Achl3cnO_3eKIGgoUQDfLFMkBXf3N55Phnz2inCmUFReOkt6pxklGi41Akr6GOBRoGbi6YIxdy6ZGuym5GQ',
  contactMap:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCByuE9T01leAJ2b-Dqwh9debecpFdKAG6c5EoGUtDg-XLlsZgIdjrI9beIH7RzQ7_TI6BipwveOkx-OTUeqKywDmEL_0TUcnx6aLncKaCzX3XaE7SRtez8wx9LlsU9aX3cMxvpv7gHaBOMymNhJ9xoBp5fIoVC35QPMqLyp_a5NaFa_6p_y3zk0fuEQdhWExB_mME5cJlGQ98drnNQmpbcDDsXI4gIDIHweBQRsQk8',
  supportDesk:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDr8xp7tOu1m0vupxRkm405a6977EsnzOiLzQ8FM5rKAStkpZQLbvOBxNWls2KgvsMgBN3-cVPBj2G3UNM5OoLjKNCeLS8K6WW2q7nO3YLFdZeesvqersHPmdRzLWlfm4Mkr11TzD2g0M1dVpoGvRcyn9WkRZQgyGGQO-m8P5m-KX0KOFK1_pH0YmkH3KU-eYQJbF30NbP8STXT-ztezXNpqOxrUEkJ0dUBRNdhZ2Yj',
};

export interface FacadeSolution {
  id: string;
  code: string;
  badge: string;
  kicker: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  catalogCategory?: string;
  specs: { label: string; value: string }[];
  standard: string;
  highlights: string;
}

export const FACADE_SOLUTIONS: FacadeSolution[] = [
  {
    id: 'dekoratif',
    code: 'BL-DKR01',
    badge: 'Amiral Çözüm',
    kicker: 'Söve & Harpuşta',
    title: 'Dekoratif Cephe',
    shortDesc:
      'Söve, harpuşta, kat silmesi, fuga, kilit taşları ve payandalar ile yapılara klasik ve modern neoklasik karakter kazandırır.',
    longDesc:
      'Yüksek yoğunluklu (30 Dansite) modifiye EPS/XPS çekirdek üzerine özel mineral dolgulu, elastik akrilik reçine zırh kaplama. Isı köprülerini ortadan kaldırırken, dış hava şartlarına, donma-çözünme döngülerine ve çatlamaya karşı 25 yılı aşkın yapısal mukavemet sunar.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDkv9qZDAS6RwzTTQOZuadFQlQ-BYMtjID0VgHRZ2V3oWE4wv5-R7DQmUucs0b_wJps7O5aaLF4MawKyMp09bICBz5D2Ou2kLzCFlzMSAYn8VSsKekZVD-w532FXsoj1PSprtDdwV3fCUVI73Fg6mwRORdnBah0ReSnT1HAvfGlDqFeZkPIdFR3oPDjckCuDscCfsLE8XutIJd6Kim5Hv4a-c0PlPW8U-LTQdLd5_70',
    catalogCategory: 'tum',
    specs: [
      { label: 'Çekirdek Yoğunluğu', value: '30 - 32 kg/m³' },
      { label: 'Yangın Tepki', value: 'B1 Alev İletmez' },
      { label: 'Elastisite Katsayısı', value: '%300 Esneme' },
    ],
    standard: 'TS EN 13163 & B1',
    highlights: 'Pencere Söveleri, Kat Silmeleri, Taç & Harpuşta',
  },
  {
    id: 'aluminyum',
    code: 'BL-ALU02',
    badge: 'Endüstriyel & Ticari',
    kicker: 'Kompozit & Panel',
    title: 'Alüminyum Cephe',
    shortDesc:
      'Alüminyum kompozit panel, menfez profilleri ve kapaklı cephe giydirme çözümleri ile yüksek hava koşulları dayanımı.',
    longDesc:
      '4mm kalınlıkta, PVDF / Lumiflon kaplamalı alüminyum levha ve yangına dayanıklı mineral çekirdekli kompozit paneller. Arka hava sirkülasyon kanalı ile yoğuşmayı önler ve bina kabuğunu solumaya teşvik eder.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDHysacC22LHM3DQGs_OEhOLDaJX0Cm38eEyY1KGFppRpZayXMflxSGUrVMZj2Z5QHNM9apG-2_B1Mf5LUdibSLkSW0EuFHtEgNWogROJRCsLmug9hGXKQGZO-jIlWRicJHTTpwjtntNSfbrNBeQQMhTtUsIxWX3IeWKbwmd9WUA4b-7egsKXjCf9S9XzIvpVx_jcrMAQjGr9ssWEZL8V1GtusVFlzsl2usy-N0VOig',
    specs: [
      { label: 'Rüzgar Yükü', value: '2.4 kN/m² Statik' },
      { label: 'Boya Kalınlığı', value: '30 μm Kynar 500' },
      { label: 'Çekirdek', value: 'FR Yangın Geciktirici' },
    ],
    standard: 'EN 13501-1 Standartı',
    highlights: '4mm PVDF Kompozit Levha & Alüminyum Taşıyıcı',
  },
  {
    id: 'silikon-cam',
    code: 'BL-GLS03',
    badge: 'Yüksek Şeffaflık',
    kicker: 'Strüktürel Giydirme',
    title: 'Silikon Cam Cephe',
    shortDesc:
      'Kesintisiz cam görünümü sağlayan gizli kanatlı strüktürel silikonlu giydirme cephe ve termal izolasyon paketleri.',
    longDesc:
      'Dıştan bakıldığında profil görünmeyen, yalnızca derz dolgulu kesintisiz cam mimarisi. Low-E kaplamalı ısıcam üniteleri, gizli kanat mekanizmaları ve çift kademeli EPDM fitil su tahliye drenaj barajı.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAFXYhIOSfNsnSqOyNcQkJanBYGLRq4m67xAvyHSqjtb3e4iBVgjCi3Csnx4YO3GQWXPXuD0Ey-dd5YWZywmPEvhVpF1BInJQSfR9dpuDQH5b5EDEvA8Rcs9kkUphRGJCpmrD3fCic598MozocG8QCudYBZ1-h647yBIwWRlfEf9mDFzX-HzQbsH2zYzvzwl7RyAX_rGhI9A903GJJkqfp6CwtKk93EABlE9d5brPIh',
    specs: [
      { label: 'Isı Geçirgenlik', value: 'Ucw ≤ 1.1 W/m²K' },
      { label: 'Hava Geçirimsizlik', value: 'Sınıf 4 (600 Pa)' },
      { label: 'Su Sızdırmazlık', value: 'Sınıf RE1200' },
    ],
    standard: 'TS EN 13830 Uyumu',
    highlights: 'Low-E Isıcam & Gizli Kanat Mekanizması',
  },
  {
    id: 'seramik',
    code: 'BL-CRM04',
    badge: 'Doğal & Havalandırmalı',
    kicker: 'Porselen & Taş Kaplama',
    title: 'Seramik Cephe',
    shortDesc:
      'Havalandırmalı altyapı profilleri üzerine görünmeyen klipsli veya kanallı porselen seramik ve sinterflex montajı.',
    longDesc:
      'Görünmeyen klipsli veya arkadan kanallı sinterflex / porselen seramik montajı. Sıfır su emme oranı sayesinde donma, asit yağmurları ve UV ışınlarına karşı solmayan, A1 tamamen yanmaz dış kabuk.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDcptWTbGqV4dSAxUoZ06hc957B0YOfafym3Dp0FmpMVBAkKvZCmi3bAiFMPZdYZxh6o9SxDsuy3r1_cJPvHA9RNz_GHVFFNw7Z5dJxD38N2Ro1lYQKwkEUw_M1yYoJ6c5dQxxjOn7cJNfEjHftoXaJ72Du9da0NWlsD8laWBdOOxZ3CQ_IHH99AF24yQTDGjZnOpfeHSMj6csd__hc9_7-hQnpvfLI95mGS_4ndDXy',
    specs: [
      { label: 'Su Emme', value: '%0.05 Emsalsiz' },
      { label: 'Yangın Sınıfı', value: 'A1 Tamamen Yanmaz' },
      { label: 'Alt Yapı', value: 'T / L Alüminyum Braket' },
    ],
    standard: 'Görünmeyen Mekanik Tespit',
    highlights: '6063 T6 Alüminyum Karkas & Porselen Levha',
  },
];

export const LED_FACADE_SYSTEM: FacadeSolution = {
  id: 'led-profiller',
  code: 'BL-LED05',
  badge: 'Gece Mimarisi',
  kicker: 'Lineer Entegrasyon',
  title: 'Cephe Aydınlatma & Gizli LED Profilleri',
  shortDesc:
    'Kablo kanalları ve alüminyum soğutucu yuvaları fabrikasyon entegre edilmiş dekoratif kat silmeleri ve harpuşta profilleri.',
  longDesc:
    'Kablo kanalları ve alüminyum soğutucu yuvaları fabrikasyon olarak entegre edilmiş dekoratif kat silmeleri ve harpuşta profilleri. Cephede armatür kirliliği yaratmadan homojen mimari gece aydınlatması sağlar.',
  image:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCDPCKxseFbi6M21c929yjl-U2fs6b7N1zzMxS2396cFFAcVW3T6Lb3LQ0RwYyaMJOujl_fmZAqCuGpD_xGmdJVVmOpxhdNeB9U2KPAlOVlZD-uUkWns4WTPaDs2YJa10lnhUcHC0PyJsTPb6_rJ7tO9p1YKQiDFS4dRxPtUcPLeTH1IL1uAgB0uaPTCZV0LEQVfDge3Kxf0afobk9yk1qUG_MbwDWgMBVu4yPhWemE',
  specs: [
    { label: 'Koruma Sınıfı', value: 'IP67 Entegre Kanal' },
    { label: 'Isı Dağıtımı', value: 'Eloksallı Termal Yuva' },
    { label: 'Mimari Etki', value: 'Endirekt Işık Huzmesi' },
  ],
  standard: 'Modüler Kablo Geçiş Yolu',
  highlights: 'IP67 Soğutucu Kanal & Homojen Gece Işığı',
};

export interface TechnicalArticle {
  id: string;
  code: string;
  kicker: string;
  title: string;
  summary: string;
  footerTag: string;
  image: string;
  readTime: string;
  details: string[];
  keySpecs: { label: string; value: string }[];
}

export const TECHNICAL_ARTICLES: TechnicalArticle[] = [
  {
    id: 'harpusta',
    code: 'KOD: HRP-2025',
    kicker: 'Klasik Estetik Detay',
    title: 'Harpuşta: Dış Cephe Tasarımında Klasik Estetik Detay',
    summary:
      'Harpuşta, dış cephede estetik derinlik sunan klasik bir elemandır. Söve sistemleriyle uyumlu çalışarak bina değerini artırır ve parapet duvarlarını yağmur tahribatından korur.',
    footerTag: 'MİMARİ DRENAJ',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD_cSGtyPdCZyF9lAGr1bMZ4rt3PICLd7SZealeD6uNU4LKGhuXacTdnpeMiXm9l9DvvIrEV73JPYUtIgBjJ9_gRlZkFirr_7i4B5s39GJHkhUsd1SD_6z7mHgwvVUgfsikEmLRIscP_ntnNs9r__yBuDs7JScnZ_OUlV69CqsdVihyD6YnYPtOZn384U4_GqNnNv8YbSvIyNL0y-XxgkF3V9_IfXZL39yQPFGrxWG5',
    readTime: '4 dk okuma',
    details: [
      'Parapet duvarlarının üst bitişlerinde kullanılan harpuştalar, bina kabuğuna üstten sızabilecek yağmur ve kar suyunu çift yönlü veya tek yönlü %4–%6 eğimle dışarı tahliye eder.',
      'Alt yüzeyde yer alan 12x8 mm ölçülerindeki damlalık kanalı (drip groove), suyun duvar yüzeyine yapışarak cephe boyasında leke ve kabarma oluşturmasını kesin olarak engeller.',
      'Bialine BHR serisi harpuştalar 30 kg/m³ yoğunluklu EPS çekirdek üzerine UV dayanımlı elastik mineral zırh kaplama ile imal edilir; betonarme harpuştalara kıyasla yapıya 1/15 oranında hafiflik kazandırır.',
    ],
    keySpecs: [
      { label: 'Drenaj Eğimi', value: '%5 Tek / Çift Yönlü' },
      { label: 'Damlalık Kanalı', value: '12 × 8 mm Alt Oluk' },
      { label: 'Ek Yeri Derzi', value: 'Poliüretan Esaslı Mastik' },
    ],
  },
  {
    id: 'epdm-fitil',
    code: 'KOD: EPDM-AIR-60',
    kicker: 'Yalıtım & Hava Dayanımı',
    title: 'EPDM Fitil: Sızdırmazlık ve Esneklik Gücü',
    summary:
      'EPDM fitil, cephe sızdırmazlığında uzun ömürlü dayanıklılık ve yüksek esneklik sunar. EPDM fitilin kimyasal yapısı ozon, UV ve ekstrem sıcaklıklarda deforme olmadan çalışır.',
    footerTag: 'SIZDIRMAZLIK',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBZapjWz0cycKZjd4FZeJqeHqSz2MV7O-ijx1Q4JrcbhC_ROFhZhHy47WJNJ5t698g646uIUo0YNZ2AkaN4lU0vrpAa8KN58eY6kPiUfjm3PyqJwG4i0VIjaAhuUIyrlygbfsMFgb5sDle4lil6l-rkEBWRGYEF0U0erxFuqfpQk9FPqIsC105FSp-sKQlqVGQsujBlg7OoXjXqIvPAGqnIsrZPCUSlKp2jpOTTjOPJ',
    readTime: '5 dk okuma',
    details: [
      'Strüktürel silikon cam ve kapaklı alüminyum giydirme cephe sistemlerinde hava, su ve akustik yalıtımın sürekliliği doğrudan kullanılan EPDM (Ethylene Propylene Diene Monomer) contaların kalitesine bağlıdır.',
      '-40°C ile +120°C arası ekstrem termal genleşme döngülerinde elastikiyetini kaybetmeyen vulkanize EPDM fitiller, TS EN 13830 RE1200 su sızdırmazlık sınıfına ulaşılmasını sağlar.',
      'Köşe birleşimlerinde vulkanize köşe parçaları veya 45° kesim-yapıştırma tekniği uygulanarak basamaklı su tahliye bariyeri oluşturulur.',
    ],
    keySpecs: [
      { label: 'Çalışma Sıcaklığı', value: '-40°C / +120°C' },
      { label: 'Shore A Sertliği', value: '60 ± 5 Shore A' },
      { label: 'Ozon & UV Direnci', value: 'ISO 1431-1 Onaylı' },
    ],
  },
  {
    id: 'kat-silmesi',
    code: 'KOD: SIL-DRIP-90',
    kicker: 'Su Yönetimi & Damlalık',
    title: 'Kat Silmesi: Dış Cephe Drenajında Önemli Rolü ve Uygulama Detayları',
    summary:
      'Kat silmesi, dış cephe drenajında su yönetimini kolaylaştıran özel profilli elemanlardır. Doğru eğim ve damlalık kanalı ile cephe lekelenmelerini tamamen önler.',
    footerTag: 'UYGULAMA TEKNİĞİ',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ9GqG-kdMauLgi67pt-iWyI_h-Z_BSHc1pMfefsP68zBmxMvrFiO9X-qqq4A6QenQfXiTTmIJamH7jmamHG000t19RO9Sau6MzIiRybFob1Q65UrmqtAQGfHovt9HKTLEnKMQ4pz-hRIMwgOlJWmkmVCoGEU4Tv6sjwmdw-gYpJHzv6yxuoatgDD1n-WOSbEm6uUaP3eZUOAXsvq56I6E9GT5m1fIA1NoOG4hwEVb',
    readTime: '4 dk okuma',
    details: [
      'Yüksek katlı yapılarda yağmur suları cephe boyunca hızlanarak alt katlarda kir izleri ve mikro çatlaklara nüfuz etme riski taşır. BKS serisi kat silmeleri kat hizalarında suyu cepheden kopararak tahliye eder.',
      'Montaj öncesinde sıva veya mantolama yüzeyi tozdan arındırılır; taraklı mala ile tam yüzey poliüretan veya çimento esaslı polimer yapıştırıcı uygulanır. 25 cm üstü profillerde mekanik dübel desteği zorunludur.',
      'Ek yerlerinde 3 mm genleşme derzi bırakılarak elastik söve tamir harcı ile tesviye edilir ve silikonlu dış cephe boyası ile sistem tamamlanır.',
    ],
    keySpecs: [
      { label: 'Profil Boyu', value: '200 cm Standart' },
      { label: 'Kaplama Kalınlığı', value: '2.5 - 3.0 mm Akrilik Zırh' },
      { label: 'Birim Ağırlık', value: '~1.8 - 3.2 kg/mt' },
    ],
  },
  {
    id: 'cephe-aydinlatma',
    code: 'KOD: LED-SOV-120',
    kicker: 'Gece Mimarisi',
    title: 'Cephe Aydınlatma Profilleri: Estetik ve Fonksiyon Bütünlüğü',
    summary:
      'Gizli LED söve ve LED kanallı söve sistemleri, cephe aydınlatma profesyonelliğini günlük yaşamda mimari bir ışık şölenine dönüştürüyor.',
    footerTag: 'AYDINLATMA PROFİLİ',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAS39k6YNN74WDQw7PR8jui4cmenjhBV4ClQbpslvzl2fxzUvsTe3G1yJH-0WBxvNwtc_jpyZnSEZXGvIRhlEcA-86vkJGlyOUxbdl8uTe-loFvoVrZUMSba2RYcR6gP9S3vTWY9DwNfVdqZ9MORf7CKnoPP1xCJ401yDy8ibvKw3rje8wPjf6N1Rp4DMljmUeEnIwe4n-V1jYEOF7_ULTlk-jMFz-2efX7HmRdIZ7g',
    readTime: '3 dk okuma',
    details: [
      'Geleneksel sonradan monte edilen dış cephe armatürleri gündüz görünümünde kablo ve kasa kirliliğine yol açar. Bialine BL-LED05 serisi profillerde eloksallı alüminyum LED soğutucu profil doğrudan söve gövdesine fabrikasyon olarak gömülür.',
      'IP67 koruma sınıfına uygun polikarbonat opal difüzör, lineer ışığı kesintisiz ve noktasız biçimde cephe yüzeyine yayar (grazing wash etkisi).',
      '2700K sıcak gün ışığından 4000K nötr beyaza veya DMX kontrollü RGBW senaryolarına kadar tam mimari esneklik sunar.',
    ],
    keySpecs: [
      { label: 'Soğutucu Kanal', value: '6063 Eloksal Alüminyum' },
      { label: 'Koruma Standardı', value: 'IP67 Su & Toz Geçirmez' },
      { label: 'Işık Açısı', value: '30° / 60° Asimetrik' },
    ],
  },
];

export interface VideoShowcase {
  id: string;
  badge: string;
  duration: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  youtubeUrl: string;
  chapters: string[];
}

export const VIDEO_SHOWCASES: VideoShowcase[] = [
  {
    id: 'cnc-imalat',
    badge: 'Üretim & Fabrika',
    duration: '04:15',
    kicker: 'Hassas CNC & Mineral Kaplama',
    title: 'CNC Hassas Söve İmalatı ve Mineral Harç Kaplama Süreci',
    description:
      'Yüksek yoğunluklu EPS blokların CNC tel kesimi ve elastik dış cephe mineral harç püskürtme aşamaları.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDkv9qZDAS6RwzTTQOZuadFQlQ-BYMtjID0VgHRZ2V3oWE4wv5-R7DQmUucs0b_wJps7O5aaLF4MawKyMp09bICBz5D2Ou2kLzCFlzMSAYn8VSsKekZVD-w532FXsoj1PSprtDdwV3fCUVI73Fg6mwRORdnBah0ReSnT1HAvfGlDqFeZkPIdFR3oPDjckCuDscCfsLE8XutIJd6Kim5Hv4a-c0PlPW8U-LTQdLd5_70',
    youtubeUrl: 'https://www.youtube.com/channel/UCqJ1O3xVGI8tQoCrfNPJ8Rw',
    chapters: [
      '00:00 — 30 Dansite Ham Blok Kalite Kontrolü',
      '01:15 — 4 Eksenli CNC Tel Kesim Parkuru',
      '02:35 — Polimer Akrilik Zırh Harç Çekme Hattı',
      '03:40 — Kürleme ve Paketleme Standardı',
    ],
  },
  {
    id: 'yalibaski-montaj',
    badge: 'Şantiye Uygulama',
    duration: '06:30',
    kicker: 'Villa & Konut Projeleri',
    title: 'Klasik ve Modern Yalıbaskı & Kat Silmesi Montaj Detayları',
    description:
      'Saha ekibimizin iskele kurulumundan özel yapıştırma harcı ve derz dolgu izolasyonuna kadar şantiye uygulaması.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAohI4TXD960ymtRNCKzXRiGB1OBcLMOT1hTQqvlX0QA4tjwtTPQUZ06Wm7tEsyZHvZcf_IImoPDtVfxyLsB2p3Oz3lyaBNUae2jRh_6iZWgM18t9n_WU77k5oNWSnQY_lSARwy-CrmjDIhK3vfi7ZP7Achl3cnO_3eKIGgoUQDfLFMkBXf3N55Phnz2inCmUFReOkt6pxklGi41Akr6GOBRoGbi6YIxdy6ZGuym5GQ',
    youtubeUrl: 'https://www.youtube.com/channel/UCqJ1O3xVGI8tQoCrfNPJ8Rw',
    chapters: [
      '00:00 — Lazer Nivo ile Kot ve Aks İşaretleme',
      '01:50 — Taraklı Yapıştırıcı ve Köşe Gönye Kesimi',
      '04:10 — Mastik Derz Dolgusu ve Tamir Harcı',
      '05:45 — Dış Cephe Silikonlu Boya Uygulaması',
    ],
  },
  {
    id: 'aluminyum-proje-turu',
    badge: 'Proje Turu',
    duration: '03:45',
    kicker: 'Mekanik Taşıyıcı Sistemler',
    title: 'Alüminyum Kompozit ve Mekanik Giydirme Cephe Projesi',
    description:
      'Statik hesaplı alt konstrüksiyon, taşyünü ısı yalıtımı ve kompozit panel montajının tamamlanmış referans turu.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDHysacC22LHM3DQGs_OEhOLDaJX0Cm38eEyY1KGFppRpZayXMflxSGUrVMZj2Z5QHNM9apG-2_B1Mf5LUdibSLkSW0EuFHtEgNWogROJRCsLmug9hGXKQGZO-jIlWRicJHTTpwjtntNSfbrNBeQQMhTtUsIxWX3IeWKbwmd9WUA4b-7egsKXjCf9S9XzIvpVx_jcrMAQjGr9ssWEZL8V1GtusVFlzsl2usy-N0VOig',
    youtubeUrl: 'https://www.youtube.com/channel/UCqJ1O3xVGI8tQoCrfNPJ8Rw',
    chapters: [
      '00:00 — L/T Alüminyum Braket Ankrajları',
      '01:10 — Taşyünü Isı & Yangın Bariyeri',
      '02:20 — 4mm PVDF Kaset Panel Kilitleme',
      '03:15 — Bitmiş Cephe Drone Çekimleri',
    ],
  },
  {
    id: 'tarihi-restorasyon',
    badge: 'Mimari Restorasyon',
    duration: '05:20',
    kicker: 'Mimari Restorasyon',
    title: 'Tarihi ve Klasik Yapılarda Dekoratif Söve & Kat Silmesi Restorasyonu',
    description:
      'Eski dokuya uygun replika söve imalatı, hassas şantiye montajı ve dış cephe boya koruma detayları.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDcptWTbGqV4dSAxUoZ06hc957B0YOfafym3Dp0FmpMVBAkKvZCmi3bAiFMPZdYZxh6o9SxDsuy3r1_cJPvHA9RNz_GHVFFNw7Z5dJxD38N2Ro1lYQKwkEUw_M1yYoJ6c5dQxxjOn7cJNfEjHftoXaJ72Du9da0NWlsD8laWBdOOxZ3CQ_IHH99AF24yQTDGjZnOpfeHSMj6csd__hc9_7-hQnpvfLI95mGS_4ndDXy',
    youtubeUrl: 'https://www.youtube.com/channel/UCqJ1O3xVGI8tQoCrfNPJ8Rw',
    chapters: [
      '00:00 — 3D Lazer Tarama ile Röleve Çıkarma',
      '01:40 — Orijinal Korniş ve Payanda Replikasyonu',
      '03:30 — Tarihi Duvara Sıfır Yük ile Montaj',
      '04:50 — Mineral Dokulu Restorasyon Boyası',
    ],
  },
];

export interface SpecMatrixRow {
  code: string;
  name: string;
  subtitle: string;
  core: string;
  fireClass: string;
  isA1?: boolean;
  uValue: string;
  mountType: string;
  dimensions: string;
  windResistance: string;
}

export const SPEC_MATRIX_ROWS: SpecMatrixRow[] = [
  {
    code: 'BL-DKR01',
    name: 'BL-DKR01 Söve Sistemleri',
    subtitle: 'Pencere ve Kat Silmeleri',
    core: '30-32 Dansite EPS / Zırh Harç',
    fireClass: 'B1 Sınıfı',
    uValue: 'λ = 0.035 W/mK',
    mountType: 'Poliüretan Harç + Mekanik Dübel',
    dimensions: 'Standart 200 cm boy · Özel kesit',
    windResistance: 'C3 / 2.4 kN/m²',
  },
  {
    code: 'BL-ALU02',
    name: 'BL-ALU02 Kompozit Panel',
    subtitle: '4mm Havalandırmalı Kaset',
    core: 'Mineral Dolgulu FR Çekirdek',
    fireClass: 'B-s1, d0 / A2',
    uValue: 'Sistemik Taşyünü 100mm',
    mountType: 'Alüminyum T-Profil Alt Taşıyıcı',
    dimensions: '1250 × 3200 mm · 4 mm kalınlık',
    windResistance: '2.4 kN/m² Statik',
  },
  {
    code: 'BL-GLS03',
    name: 'BL-GLS03 Strüktürel Silikon',
    subtitle: 'Giydirme Cam Cephe',
    core: '6mm Temperli + 16mm Arg + 6mm Low-E',
    fireClass: 'E30 / EI60 Opsiyon',
    uValue: 'Ucw ≤ 1.1 W/m²K',
    mountType: 'Düşey/Yatay Alüminyum Karkas',
    dimensions: 'Maks. modül 1600 × 3600 mm',
    windResistance: 'RE1200 / 2.4 kN/m²',
  },
  {
    code: 'BL-CRM04',
    name: 'BL-CRM04 Porselen Seramik',
    subtitle: 'Gizli Klipsli Mekanik Cephe',
    core: '3-5mm Sinterflex / Porselen Taş',
    fireClass: 'A1 Tamamen Yanmaz',
    isA1: true,
    uValue: 'Arka Yalıtım 80-120mm',
    mountType: 'Gizli Kanallı Klips Sistemi',
    dimensions: '60×120 / 120×240 cm plakalar',
    windResistance: '3.0 kN/m² Ankrajlı',
  },
  {
    code: 'BL-LED05',
    name: 'BL-LED05 Işıklı Silmeler',
    subtitle: 'Kanal Entegreli Mimari Söve',
    core: 'Eloksallı Alüminyum + Sertleştirilmiş EPS',
    fireClass: 'B1 Sınıfı',
    uValue: 'λ = 0.038 W/mK',
    mountType: 'Kimyasal Ankraj + Geçmeli Ray',
    dimensions: '200 cm modüler IP67 kanal',
    windResistance: 'C3 / 2.2 kN/m²',
  },
];

export interface ReferenceProject {
  id: string;
  title: string;
  category: 'sove' | 'aluminyum' | 'silikon-cam' | 'seramik';
  categoryLabel: string;
  year: string;
  location: string;
  areaLabel: string;
  description: string;
  image: string;
  specs: { label: string; value: string; highlight?: boolean }[];
  engineerNotes: string;
  systemCodes: string[];
}

export const REFERENCE_PROJECTS: ReferenceProject[] = [
  {
    id: 'vadi-panorama',
    title: 'Vadi Panorama Evleri',
    category: 'sove',
    categoryLabel: 'Dekoratif Söve',
    year: '2024',
    location: 'Maslak, İstanbul',
    areaLabel: '18.000 m² İmalat',
    description:
      'Dekoratif Söve, Kat Silmesi ve Özel CNC İmalat Pencere Kemeri. Yüksek yoğunluklu EPS üzeri akrilik elyaf mineral zırh kaplama.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCnk3TjG0FPXFkMCmsZ6j656OePFOB0TfduBS9dKkdY-cf_DeTl5IJ7oTlXDGpi-wsZe-Xo68zobyp6vRw7Tz9dJy-SLkb6Edk7i-a4_iZxmuan12JECmqCri8onZHjie768LaiEnVsslNobuIAY--X6yPyej6uAG0LldS1y5fiLP-Qe2w2bt4QpQdbDVe0sYHNLCt3Dg4U6p89_k0u49dEbqTNqWT3O07clZTCppm7',
    specs: [
      { label: 'RÜZGAR YÜKÜ SINIFI', value: 'C3 / 2400 Pa' },
      { label: 'YANGIN TEPKİSİ', value: 'B-s1, d0 Sertifikalı', highlight: true },
    ],
    engineerNotes:
      'Yüksek rüzgar koridorunda konumlanan 4 blokta BKS-0001 kat silmesi ve kemerli pencere söveleri kimyasal dübel takviyeli poliüretan harç ile uygulanmıştır.',
    systemCodes: ['BL-DKR01', 'BKS-0001', 'BHR-0001'],
  },
  {
    id: 'aura-plaza',
    title: 'Aura Plaza & Business Center',
    category: 'silikon-cam',
    categoryLabel: 'Silikon Giydirme Cam',
    year: '2024',
    location: 'Ataşehir, İstanbul',
    areaLabel: '24.500 m² Cephe',
    description:
      'Strüktürel Silikon Cam Cephe, Düşey & Yatay Gizli Kanat Sistemleri ve Alüminyum Kompozit Levha giydirme uygulaması.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAgDyqUj827igrmD6RrflvncxKJucF-QziVl4aFSnhATXMMhC-LptNcPHO25Bti75MjRQlye3TwedosLXuB-WDRRNnwnxsPglSAAoc3zJwnJkNf4-mBwV1i_q4OdCnM2oT7i72uVgqXW-LWsYXAtghKbi5gnLUR6J7TtRPeWpCqCIL8dbz7BjsXHEZgUEPqtBnrPlDJRxrcdIHdYUoUDNrqGvYt-cl7yJHeqsN5P6c9',
    specs: [
      { label: 'ISI İLETİM KATSAYISI', value: 'Uw: 1.1 W/m²K' },
      { label: 'AKUSTİK YALITIM', value: 'Rw = 42 dB', highlight: true },
    ],
    engineerNotes:
      '28 katlı iş merkezinde Dow Corning 993 strüktürel silikon ve çift EPDM contalı gizli dışa açılır kanat modülleri ile %100 hava-su geçirimsizlik elde edilmiştir.',
    systemCodes: ['BL-GLS03', 'BL-ALU02'],
  },
  {
    id: 'koru-konaklari',
    title: 'Koru Konakları Butik Rezidans',
    category: 'sove',
    categoryLabel: 'Dekoratif Söve & Taç',
    year: '2023',
    location: 'Bahçeşehir, İstanbul',
    areaLabel: '8.400 m² İmalat',
    description:
      'Klasik Fransız Balkon Söveleri, Harpuşta, Kilit Taşı ve Taç Modelleri. Özel reçine harcı ile hava koşullarına tam direnç.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAdqM7bQ1zmvmCLTiOG9kexCmZ1VWsIdklTuYMqoOLo4FDlWjHT3DST7NDNW6VyoPLO1Y-tELT2GCW-HCg8XdMJgI42eVkqUwZ0_fz6UvToCXCu1wGi1Ds-2he9yUw-0xUgcHrnhXgAiI1wN7G921lWUw3mV1KHKtg54d1H5Y6taEtDhegUXsZ8WmcLFzWuTFr6rpQlF1TM76DpvKoCufo0BAAtsXsZPvUHmRggxv7o',
    specs: [
      { label: 'MATERYAL YOĞUNLUĞU', value: '30-32 kg/m³ EPS Core' },
      { label: 'KAPLAMA SERTLİĞİ', value: 'Shore D 65 Zırh', highlight: true },
    ],
    engineerNotes:
      'Neoklasik villa konseptinde özel tasarım kilit taşları, sütun başlıkları ve su tahliyeli harpuşta profilleri 4 eksenli CNC parkurunda üretilmiştir.',
    systemCodes: ['BL-DKR01', 'BL-SOV-01', 'BHR-0001'],
  },
  {
    id: 'metro-ikiz-kuleler',
    title: 'Metro İkiz Kuleler',
    category: 'seramik',
    categoryLabel: 'Seramik & Taş Kaplama',
    year: '2023',
    location: 'Kartal, İstanbul',
    areaLabel: '32.000 m²',
    description:
      'Geniş Açıklıklı Porselen Seramik ve Gizli LED Aydınlatmalı Cephe. Gizli klipsli alüminyum alt konstrüksiyon taşıyıcı karkas.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbQfmuto80suFtAzgnKx2yQPtaritcfXw4aED4J1dm07x0emz-3vGXer_EKKfhWYvcYGphuhCTWMI7zaq2hsjiKp7C3I82HZJDmf-RyP5CumfQBP0dabS-8qK7PkFN3IrvdXfLDcBY-rUaDYVCX3zS5xmO_iRNFUeX_QhkQNpYRAztOUncvkgwKF_OObPJwCuAz3eekNxMZS8GDNgDOA6yTidVcxm2u4rzZYxieAFw',
    specs: [
      { label: 'HAVALANDIRMA BOŞLUĞU', value: '50 mm Doğal Hava Bacası' },
      { label: 'ALT KONSTRÜKSİYON', value: '6063 T6 Alüminyum', highlight: true },
    ],
    engineerNotes:
      'Marmara rüzgar yüküne göre 120×240 cm porselen plakalar arkadan güvenlik fileli ve gizli agraflı sistemle monte edilmiş, kat çizgilerine IP67 LED kanalı eklenmiştir.',
    systemCodes: ['BL-CRM04', 'BL-LED05'],
  },
  {
    id: 'tarihi-konak',
    title: 'Tarihi Konak Restorasyonu',
    category: 'sove',
    categoryLabel: 'Restorasyon & Söve',
    year: '2022',
    location: 'Beyoğlu, İstanbul',
    areaLabel: 'Anıtlar Kurulu Onaylı',
    description:
      'Özgün Röleveye Uygun Birebir 3D Lazer Tarama ve CNC Replikasyon Söve İmalatı. Tarihi dokuyu koruyan hafif ve dayanıklı çözümler.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBecF4ZAVu_Pw0NXFxBy1fA8nEI1W0HeHAN_wCPl0BYtDvLxKN8FLC_C0XQq1DIeWDSRyFnjbZZoQ-idu0-EKFekhxXOyoCHrViI3Td52nyd2D2NpiD1-CvBjfRkx8S6QZBCcsykjmiThCQm58F0U5BfaSkzKRgR8QyTxCn39BZOQCEDyxF3j3GGl_RqPjCTDVQxbhStv9we1zri_wGYzMif2Thl3eQDu2YJ9vtNAdS',
    specs: [
      { label: 'RÖLEVE TOLERANSI', value: '± 0.5 mm Optik Hassasiyet' },
      { label: 'YÜZEY BİTİŞİ', value: 'Doğal Taş Dokulu Mineral', highlight: true },
    ],
    engineerNotes:
      '19. yüzyıl yığma yapının taşıyıcı duvarlarına ek yük bindirmemek adına beton/taş ağırlığının 1/15’i hafifliğinde replika korniş ve payandalar imal edilmiştir.',
    systemCodes: ['BL-DKR01', 'BKB-0001'],
  },
  {
    id: 'bialine-lojistik',
    title: 'Bialine Lojistik ve İdari Merkez',
    category: 'aluminyum',
    categoryLabel: 'Alüminyum Kompozit',
    year: '2024',
    location: 'Hadımköy, İstanbul',
    areaLabel: '14.000 m² Kabuk',
    description:
      'Endüstriyel Alüminyum Panel & Kompozit Kabuk Mimarisi. Yüksek korozyon dirençli 4mm PVDF kaplamalı kompozit levha montajı.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCq25kZWidAecRLPqhwBHMn4_CfZ3nHuuZplz5Twjc3Zk9cjUheDHtxXVym6wAKgJwmvdodhzvF8WmMPliz-4BsMgbGLQxfmMKIU0B2HTdb_Tv_Y_hcnGi7xQepwqDUoqV_18FcfHlbsWzIyy9OVrSBOfCSxuRo4LpK78CIdMrzRKJXzRoLBPim0LNyq9oFV6xfkP0lkPT77baCu5EjDkZBZ_Gw6y_-X61C8mEqnKpm',
    specs: [
      { label: 'KOMPOZİT ÇEKİRDEK', value: 'Mineral Dolgulu FR A2 Sınıfı' },
      { label: 'BOYA GARANTİSİ', value: '20 Yıl Kynar 500 PVDF', highlight: true },
    ],
    engineerNotes:
      'Antrasit ve şampanya metalik 4mm A2 kompozit kasetler gizli fuga birleşimleri ve güneşe duyarlı alüminyum güneş kırıcı kanatlarla uygulanmıştır.',
    systemCodes: ['BL-ALU02'],
  },
];

// Catalog Images matching the exact Stitch Catalog HTML
const IMG_ASTAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAVnjaQIafsBLWW5q3fDGu8tGuos72y-sC8oRQpCjEuVJ8dViuy3F6tG4xT13P5QH9A0VnZIuDJDdBcwWEE-ytGFpo5IJPCI161QrvQmwx7Etk-_MQ3fcp_wBhrTsthUmTnG2-Bp_I0Q5Txy--kE8_qVegoS0xpvnSxJoozIGku_hWnxlpbllu9uCTQpE-uuA0wrct9tI5JYwxUNnhOdoq6nibL6SO4zixHnA8pAAIs';
const IMG_CITA =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCo99N0krJuEWrYPqxNe1mkAhy1uY0AWR21317N-mV81lFU4YSICv5YpCS_ssYkMNooiFaPt224yo0owK8vnX-9-tU7ECx1oY4PB4Uxw3ELjjw6EKqjMPioNQ3x61x7cxVyuNDTOt7t4aZlRpFHIG1dWSztGbpyzdr7vCVU98dhFE6-DRoRsPzgbJ4AZiB5a1g9yz21X5IJry6DkAROw4GMN8WHZpdoZbtNzb1p2M1k';
const IMG_DENIZLIK =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAr8u00PfwZFm954vUu2WsnP4LGMOH6DA-KrK83HlTWIKbEcGlWWmctLJGtb8wr8BFdJCxsEViujzrug_SVZ-lf0-Da97_0F9jIQtpZE3OS4_xI3uObL_wlg3QIqmmaSF-yfhGRO9L2zgfYQzbRowDPq8eu-MFECrLhXTZYgAfnZUJ79Qdi4_E3xFXZgxh45SQtmiVN9qHoOLTRWq4i0UMDB5X1BAL1QOtTj2LdT1SW';
const IMG_HARPUSTA =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAON-wXLl6qwGJiimB_vTEU2eEkIpGfFw7i0oOlY24P1w2MdLijXsXEJg8jLmtOJjq1xnVbGfitqPweZqSktw-j49GgSeV8RKcKe3wnzZtJUrHuM3yVwaytG4vsQUfDf4z2VDv6xJ1sqcGeAmGA8SJl60-jK1fpMJzObO0n5PeARbhDL038tM4GTf14pj6SfhSsgvuBNGs_0E80-Ob0P2EMWTzD4bdRD_PuW-_JF168';

export interface CatalogCategory {
  id: string;
  label: string;
  count: number;
}

export interface CatalogCategory {
  id: string;
  label: string;
  count: number;
}

export interface CatalogProduct {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  categoryLabel: string;
  widthCm: number;
  thicknessCm: number;
  lengthCm: number;
  density: string;
  coating: string;
  fireClass: string;
  description: string;
  image: string;
  featuredOrder: number;
}

export interface CatalogCategory {
  id: string;
  label: string;
  count: number;
}

export interface CatalogProduct {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  categoryLabel: string;
  widthCm: number;
  thicknessCm: number;
  lengthCm: number;
  density: string;
  coating: string;
  fireClass: string;
  description: string;
  image: string;
  featuredOrder: number;
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    "id": "tum",
    "label": "Tüm Uygulama Profilleri",
    "count": 146
  },
  {
    "id": "mantolama-plakalari",
    "label": "Mantolama Plakaları",
    "count": 7
  },
  {
    "id": "soveler",
    "label": "Söveler",
    "count": 21
  },
  {
    "id": "sove-altlari",
    "label": "Söve Altları",
    "count": 4
  },
  {
    "id": "daire-soveler",
    "label": "Daire Söveler",
    "count": 3
  },
  {
    "id": "yan-dekorlar",
    "label": "Yan Dekorlar",
    "count": 3
  },
  {
    "id": "citalar",
    "label": "Çıtalar",
    "count": 4
  },
  {
    "id": "taclar",
    "label": "Taçlar",
    "count": 9
  },
  {
    "id": "fuga-profilleri",
    "label": "Fuga Profilleri",
    "count": 3
  },
  {
    "id": "harpustalar",
    "label": "Harpuştalar",
    "count": 3
  },
  {
    "id": "kose-profili-basliklari",
    "label": "Köşe Profili Başlıkları",
    "count": 6
  },
  {
    "id": "kose-profilleri",
    "label": "Köşe Profilleri",
    "count": 9
  },
  {
    "id": "kat-silmeleri",
    "label": "Kat Silmeleri",
    "count": 18
  },
  {
    "id": "kilit-taslari",
    "label": "Kilit Taşları",
    "count": 5
  },
  {
    "id": "motifler",
    "label": "Motifler",
    "count": 5
  },
  {
    "id": "pimas-gizlemeler",
    "label": "Pimaş Gizlemeler",
    "count": 4
  },
  {
    "id": "payandalar",
    "label": "Payandalar",
    "count": 9
  },
  {
    "id": "sutun-baslari",
    "label": "Sütun Başları",
    "count": 6
  },
  {
    "id": "sutunlar",
    "label": "Sütunlar",
    "count": 8
  },
  {
    "id": "tac-ustleri",
    "label": "Taç Üstleri",
    "count": 3
  },
  {
    "id": "isi-yalitim-sistemleri",
    "label": "Isı Yalıtım Sistemleri",
    "count": 11
  },
  {
    "id": "denizlikler",
    "label": "Denizlikler",
    "count": 5
  }
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    "id": "bmd-0401",
    "code": "BMD-0401",
    "title": "BMD-0401",
    "subtitle": "Düz Mantolama Plakası",
    "category": "mantolama-plakalari",
    "categoryLabel": "Mantolama Plakaları",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Düz mantolama plakası ile dış cephe yalıtımında enerji tasarrufu sağlayın. Bialine 2008'den beri güvenilir ısı yalıtım çözümleri sunar, konforlu yaşam alanları yaratır.",
    "image": "https://bialine.com/wp-content/uploads/2025/08/bmd_0401.png",
    "featuredOrder": 1
  },
  {
    "id": "bmf-0401",
    "code": "BMF-0401",
    "title": "BMF-0401",
    "subtitle": "50 cm Fugalı Mantolama Plakası",
    "category": "mantolama-plakalari",
    "categoryLabel": "Mantolama Plakaları",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Fugalı mantolama plakası, cephelerde estetik çizgiler ve üstün ısı yalıtımı sağlar. Bialine kaliteli EPS malzeme ile enerji verimliliğini artırır, dayanıklıdır.",
    "image": "https://bialine.com/wp-content/uploads/2025/08/bmf_0401.png",
    "featuredOrder": 2
  },
  {
    "id": "bmf-0402",
    "code": "BMF-0402",
    "title": "BMF-0402",
    "subtitle": "25 cm Fugalı Mantolama Plakası",
    "category": "mantolama-plakalari",
    "categoryLabel": "Mantolama Plakaları",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif mantolama plakası ile cephe kaplamada şıklık ve yalıtım bir arada. Bialine 2008'den beri uzman üretimle enerji tasarrufu sağlar, uzun ömürlüdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/08/bmf_0402.png",
    "featuredOrder": 3
  },
  {
    "id": "bmf-0403",
    "code": "BMF-0403",
    "title": "BMF-0403",
    "subtitle": "12,5 cm Fugalı Mantolama Plakası",
    "category": "mantolama-plakalari",
    "categoryLabel": "Mantolama Plakaları",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce profilli mantolama plakası, cephelerde zarif detaylar ve etkili ısı yalıtımı sunar. Bialine güvencesiyle dayanıklı, ekonomik ve çevreci yalıtım çözümü.",
    "image": "https://bialine.com/wp-content/uploads/2025/08/bmf_0403.png",
    "featuredOrder": 4
  },
  {
    "id": "bmf-0404",
    "code": "BMF-0404",
    "title": "BMF-0404",
    "subtitle": "10 cm Fugalı Mantolama Plakası",
    "category": "mantolama-plakalari",
    "categoryLabel": "Mantolama Plakaları",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Kompakt mantolama plakası, dar alanlarda mükemmel yalıtım performansı gösterir. Bialine kalitesiyle enerji maliyetlerini düşürür, cepheye modern görünüm kazandırır.",
    "image": "https://bialine.com/wp-content/uploads/2025/08/bmf_0404.png",
    "featuredOrder": 5
  },
  {
    "id": "bml-0600",
    "code": "BML-0600",
    "title": "BML-0600",
    "subtitle": "5x5 cm Kanallı Mantolama Plakası",
    "category": "mantolama-plakalari",
    "categoryLabel": "Mantolama Plakaları",
    "widthCm": 5,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Kanallı mantolama plakası, cephelerde hareketli ve modern bir görünüm oluşturur. Bialine 2008'den beri yüksek yoğunluklu EPS ile üstün ısı yalıtımı sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/08/bml_0600.png",
    "featuredOrder": 6
  },
  {
    "id": "bmf-1000",
    "code": "BMF-1000",
    "title": "BMF-1000",
    "subtitle": "100 cm Fugalı Mantolama Plakası",
    "category": "mantolama-plakalari",
    "categoryLabel": "Mantolama Plakaları",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Geniş yüzeyli fugalı mantolama plakası, büyük cephelerde hızlı ve estetik uygulama sunar. Bialine uzmanlığıyla enerji tasarrufu ve dayanıklılık bir arada.",
    "image": "https://bialine.com/wp-content/uploads/2025/08/bmf_1000.png",
    "featuredOrder": 7
  },
  {
    "id": "bsv-0001",
    "code": "BSV-0001",
    "title": "BSV-0001",
    "subtitle": "10x3 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 10,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif söve, cephelerde mimari zarafet ve şık detaylar oluşturur. Bialine 2008'den beri kaliteli malzeme ile uzun ömürlü, estetik dış cephe çözümleri sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/08/bsv_0001.png",
    "featuredOrder": 8
  },
  {
    "id": "bsv-0002",
    "code": "BSV-0002",
    "title": "BSV-0002",
    "subtitle": "12x3 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 12,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Cephe sövesi, binalara karakter katan dekoratif bir unsurdur. Bialine kalitesiyle dayanıklı, hava koşullarına dirençli ve göz alıcı bir görünüm sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0002.png",
    "featuredOrder": 9
  },
  {
    "id": "bsv-0003",
    "code": "BSV-0003",
    "title": "BSV-0003",
    "subtitle": "15x3 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 15,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dış cephe sövesi, yapılara prestij ve estetik değer katar. Bialine 2008'den beri üretim uzmanlığıyla sağlam, uzun ömürlü ve mimari uyumlu çözümler.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0003.png",
    "featuredOrder": 10
  },
  {
    "id": "bsv-0004",
    "code": "BSV-0004",
    "title": "BSV-0004",
    "subtitle": "15x4 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 15,
    "thicknessCm": 4,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif söve, cephe tasarımında güçlü hatlar ve modern görünüm sunar. Bialine güvencesiyle darbelere dayanıklı, kolay montajlı ve estetik kaplama elemanı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0004.png",
    "featuredOrder": 11
  },
  {
    "id": "bsv-0005",
    "code": "BSV-0005",
    "title": "BSV-0005",
    "subtitle": "20x3 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 20,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Cephe sövesi, binaların dış cephesinde etkileyici bir görsel şölen yaratır. Bialine 2008'den beri kaliteli hammadde ile üretilir, uzun yıllar ilk günkü gibi.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0005.png",
    "featuredOrder": 12
  },
  {
    "id": "bsv-0006",
    "code": "BSV-0006",
    "title": "BSV-0006",
    "subtitle": "20x4 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 20,
    "thicknessCm": 4,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif söve, mimari detaylarda zarafeti ve sağlamlığı birleştirir. Bialine uzman ekibiyle üretilen bu eleman, cepheye değer katar ve koruma sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0006.png",
    "featuredOrder": 13
  },
  {
    "id": "bsv-0007",
    "code": "BSV-0007",
    "title": "BSV-0007",
    "subtitle": "14x3 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 14,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Cephe sövesi, bina cephelerinde uyumlu bütünlük ve şıklık sağlar. Bialine 2008'den beri deneyimli üretimle dayanıklı, estetik ve iklim koşullarına dayanıklıdır.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0007.png",
    "featuredOrder": 14
  },
  {
    "id": "bsv-0008",
    "code": "BSV-0008",
    "title": "BSV-0008",
    "subtitle": "15x3 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 15,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dış cephe sövesi, modern mimaride vazgeçilmez bir detaydır. Bialine kalitesiyle kolay uygulanır, uzun ömürlüdür ve cepheyi dış etkenlerden korur.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0008.png",
    "featuredOrder": 15
  },
  {
    "id": "bsv-0009",
    "code": "BSV-0009",
    "title": "BSV-0009",
    "subtitle": "13x5 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 13,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif söve, özgün cephe tasarımları için idealdir. Bialine 2008'den beri ürettiği bu ürünle binalara karakter kazandırır, estetik ve dayanıklılık sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0009.png",
    "featuredOrder": 16
  },
  {
    "id": "bsv-0010",
    "code": "BSV-0010",
    "title": "BSV-0010",
    "subtitle": "10,5x3 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 10.5,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce profilli söve, cephelerde narin ve şık çizgiler oluşturur. Bialine güvencesiyle yüksek yoğunluklu malzeme, kolay montaj ve uzun ömürlü kullanım sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0010.png",
    "featuredOrder": 17
  },
  {
    "id": "bsv-0011",
    "code": "BSV-0011",
    "title": "BSV-0011",
    "subtitle": "15x4,5 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 15,
    "thicknessCm": 4.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif söve, cephe kaplamada modern ve çağdaş bir dokunuştur. Bialine 2008'den beri kaliteli üretimle estetik, dayanıklı ve hava şartlarına dirençlidir.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0011.png",
    "featuredOrder": 18
  },
  {
    "id": "bsv-0012",
    "code": "BSV-0012",
    "title": "BSV-0012",
    "subtitle": "15x4,5 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 15,
    "thicknessCm": 4.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Cephe sövesi, mimari projelere zarafet ve bütünlük katar. Bialine uzmanlığıyla üretilen bu ürün, kolay temizlenir, uzun süre ilk günkü görünümünü korur.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0012.png",
    "featuredOrder": 19
  },
  {
    "id": "bsv-0013",
    "code": "BSV-0013",
    "title": "BSV-0013",
    "subtitle": "15x5 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif söve, güçlü hatlarıyla cepheye dinamizm ve estetik katar. Bialine 2008'den beri güvenilir marka olarak, dayanıklı ve çevre dostu malzeme sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0013.png",
    "featuredOrder": 20
  },
  {
    "id": "bsv-0014",
    "code": "BSV-0014",
    "title": "BSV-0014",
    "subtitle": "12x4,5 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 12,
    "thicknessCm": 4.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Cephe sövesi, bina dış cephesinde kusursuz detaylar ve şıklık sağlar. Bialine kalitesiyle darbelere karşı dayanıklı, kolay uygulanabilir ve uzun ömürlüdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0014.png",
    "featuredOrder": 21
  },
  {
    "id": "bsv-0015",
    "code": "BSV-0015",
    "title": "BSV-0015",
    "subtitle": "15x5 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif söve, modern cephe tasarımlarında vazgeçilmez bir elemandır. Bialine 2008'den beri üretim uzmanlığıyla estetik, sağlam ve iklim koşullarına dayanıklı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0015.png",
    "featuredOrder": 22
  },
  {
    "id": "bsv-0016",
    "code": "BSV-0016",
    "title": "BSV-0016",
    "subtitle": "15x2,5 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 15,
    "thicknessCm": 2.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce çizgili söve, cephelerde minimal ve şık bir görünüm yaratır. Bialine güvencesiyle yüksek kaliteli malzeme, kolay temizlik ve uzun ömürlü kullanım.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0016.png",
    "featuredOrder": 23
  },
  {
    "id": "bsv-0017",
    "code": "BSV-0017",
    "title": "BSV-0017",
    "subtitle": "12x2,5 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 12,
    "thicknessCm": 2.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif söve, mimari detaylarda incelik ve estetiği birleştirir. Bialine 2008'den beri deneyimli üretimle dayanıklı, hafif ve kolay uygulanabilir.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0017.png",
    "featuredOrder": 24
  },
  {
    "id": "bsv-0018",
    "code": "BSV-0018",
    "title": "BSV-0018",
    "subtitle": "10x2,5 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 10,
    "thicknessCm": 2.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Cephe sövesi, binalara narin ve zarif bir görünüm kazandırır. Bialine kalitesiyle uzun süreli koruma, estetik görünüm ve kolay montaj avantajı sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0018.png",
    "featuredOrder": 25
  },
  {
    "id": "bsv-0019",
    "code": "BSV-0019",
    "title": "BSV-0019",
    "subtitle": "10x3 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 10,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif söve, dış cephelerde şık ve göz alıcı detaylar oluşturur. Bialine 2008'den beri güvenilir marka olarak, dayanıklı ve çevreci malzeme tercihi.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0019.png",
    "featuredOrder": 26
  },
  {
    "id": "bsv-0020",
    "code": "BSV-0020",
    "title": "BSV-0020",
    "subtitle": "15x3 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 15,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Cephe sövesi, mimari projelere uyum sağlayan estetik bir çözümdür. Bialine uzmanlığıyla üretilen bu ürün, hava koşullarına dirençli ve uzun ömürlüdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0020.png",
    "featuredOrder": 27
  },
  {
    "id": "bsv-0021",
    "code": "BSV-0021",
    "title": "BSV-0021",
    "subtitle": "20x3 cm Söve",
    "category": "soveler",
    "categoryLabel": "Söveler",
    "widthCm": 20,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif söve, görkemli cephe tasarımları için idealdir. Bialine 2008'den beri kaliteli hammadde ile üretir, sağlam ve estetik bir dış cephe elemanı sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsv_0021.png",
    "featuredOrder": 28
  },
  {
    "id": "bsa-0001",
    "code": "BSA-0001",
    "title": "BSA-0001",
    "subtitle": "BSA-0001",
    "category": "sove-altlari",
    "categoryLabel": "Söve Altları",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Söve altı profili, cephe alt detaylarını tamamlayan dekoratif bir çözümdür. Bialine kalitesiyle dayanıklı, kolay montajlı ve mimari bütünlüğü sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsa_0001.png",
    "featuredOrder": 29
  },
  {
    "id": "bsa-0002",
    "code": "BSA-0002",
    "title": "BSA-0002",
    "subtitle": "20x19x7,5 cm Söve Altı",
    "category": "sove-altlari",
    "categoryLabel": "Söve Altları",
    "widthCm": 20,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Söve altı, cephe kaplamada alt yapıyı güçlendiren estetik bir elemandır. Bialine 2008'den beri üretim uzmanlığıyla sağlam, uzun ömürlü ve şık görünüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsa_0002.png",
    "featuredOrder": 30
  },
  {
    "id": "bsa-0003",
    "code": "BSA-0003",
    "title": "BSA-0003",
    "subtitle": "30x10x3,5 cm Söve Altı",
    "category": "sove-altlari",
    "categoryLabel": "Söve Altları",
    "widthCm": 30,
    "thicknessCm": 10,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif söve altı, geniş yüzeylerde cephe bütünlüğünü korur. Bialine güvencesiyle dayanıklı malzeme, kolay uygulama ve estetik bitiş sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsa_0003.png",
    "featuredOrder": 31
  },
  {
    "id": "bsa-0004",
    "code": "BSA-0004",
    "title": "BSA-0004",
    "subtitle": "15x30x4 cm Söve Altı",
    "category": "sove-altlari",
    "categoryLabel": "Söve Altları",
    "widthCm": 15,
    "thicknessCm": 30,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Söve altı profili, cephe kaplamada mükemmel bitiş detayları sunar. Bialine 2008'den beri kaliteli üretimle uzun ömürlü, sağlam ve dekoratif çözüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsa_0004.png",
    "featuredOrder": 32
  },
  {
    "id": "bds-0001",
    "code": "BDS-0001",
    "title": "BDS-0001",
    "subtitle": "12x4 cm Daire Söve",
    "category": "daire-soveler",
    "categoryLabel": "Daire Söveler",
    "widthCm": 12,
    "thicknessCm": 4,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Daire söve, yuvarlak hatlarda estetik ve dekoratif kaplama sağlar. Bialine uzmanlığıyla kavisli yüzeylerde kusursuz uyum, dayanıklılık ve şıklık sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bds_0001.png",
    "featuredOrder": 33
  },
  {
    "id": "bds-0002",
    "code": "BDS-0002",
    "title": "BDS-0002",
    "subtitle": "12x4 cm Daire Söve",
    "category": "daire-soveler",
    "categoryLabel": "Daire Söveler",
    "widthCm": 12,
    "thicknessCm": 4,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif daire söve, özgün cephe tasarımlarına uyum sağlar. Bialine 2008'den beri ürettiği bu ürünle, kavisli detaylarda estetik ve sağlamlık bir arada.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bds_0002.png",
    "featuredOrder": 34
  },
  {
    "id": "bds-0003",
    "code": "BDS-0003",
    "title": "BDS-0003",
    "subtitle": "12x4 cm Daire Söve",
    "category": "daire-soveler",
    "categoryLabel": "Daire Söveler",
    "widthCm": 12,
    "thicknessCm": 4,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Daire söve, mimari projelerde yuvarlak hatlara zarafet katar. Bialine kalitesiyle dayanıklı, kolay uygulanabilir ve uzun ömürlü dekoratif çözümdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bds_0003.png",
    "featuredOrder": 35
  },
  {
    "id": "byd-0001",
    "code": "BYD-0001",
    "title": "BYD-0001",
    "subtitle": "23x19x7,5 Yan Dekor",
    "category": "yan-dekorlar",
    "categoryLabel": "Yan Dekorlar",
    "widthCm": 23,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Yan dekor, cephe yan yüzeylerinde bütünlük ve estetik sağlar. Bialine 2008'den beri güvenilir üretimle dayanıklı, hava koşullarına dirençli ve şık görünüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/byd_0001.png",
    "featuredOrder": 36
  },
  {
    "id": "byd-0002",
    "code": "BYD-0002",
    "title": "BYD-0002",
    "subtitle": "23x19x7,5 Yan Dekor",
    "category": "yan-dekorlar",
    "categoryLabel": "Yan Dekorlar",
    "widthCm": 23,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif yan dekor, binalara modern ve şık bir yan kaplama sunar. Bialine uzmanlığıyla kolay montaj, uzun ömür ve estetik görünüm garantisi verir.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/byd_0002.png",
    "featuredOrder": 37
  },
  {
    "id": "byd-0003",
    "code": "BYD-0003",
    "title": "BYD-0003",
    "subtitle": "23x19x7,5 Yan Dekor",
    "category": "yan-dekorlar",
    "categoryLabel": "Yan Dekorlar",
    "widthCm": 23,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Yan dekor elemanı, cephe yanlarında kusursuz bitiş detayları oluşturur. Bialine 2008'den beri kaliteli malzeme ile üretilir, dayanıklı ve göz alıcıdır.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/byd_0003.png",
    "featuredOrder": 38
  },
  {
    "id": "bct-0001",
    "code": "BCT-0001",
    "title": "BCT-0001",
    "subtitle": "7,5x3 cm Çıta",
    "category": "citalar",
    "categoryLabel": "Çıtalar",
    "widthCm": 7.5,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif çıta, cephelerde ince ve zarif çizgiler oluşturur. Bialine güvencesiyle yüksek kaliteli malzeme, kolay uygulama ve uzun ömürlü estetik çözüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bct_0001.png",
    "featuredOrder": 39
  },
  {
    "id": "bct-0002",
    "code": "BCT-0002",
    "title": "BCT-0002",
    "subtitle": "7x4 cm Çıta",
    "category": "citalar",
    "categoryLabel": "Çıtalar",
    "widthCm": 7,
    "thicknessCm": 4,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Cephe çıtası, modern mimaride detayları vurgulayan bir elemandır. Bialine 2008'den beri üretim uzmanlığıyla dayanıklı, hafif ve iklim koşullarına dirençli.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bct_0002.png",
    "featuredOrder": 40
  },
  {
    "id": "bct-0003",
    "code": "BCT-0003",
    "title": "BCT-0003",
    "subtitle": "5x3 cm Çıta",
    "category": "citalar",
    "categoryLabel": "Çıtalar",
    "widthCm": 5,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce profilli çıta, minimalist cephe tasarımları için idealdir. Bialine kalitesiyle kolay montaj, estetik görünüm ve uzun süreli koruma sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bct_0003.png",
    "featuredOrder": 41
  },
  {
    "id": "bct-0004",
    "code": "BCT-0004",
    "title": "BCT-0004",
    "subtitle": "10x10 cm Çıta",
    "category": "citalar",
    "categoryLabel": "Çıtalar",
    "widthCm": 10,
    "thicknessCm": 10,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif çıta, cephelerde güçlü ve belirgin hatlar oluşturur. Bialine 2008'den beri deneyimli üretimle sağlam, dayanıklı ve modern görünüm sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bct_0004.png",
    "featuredOrder": 42
  },
  {
    "id": "btc-0001",
    "code": "BTC-0001",
    "title": "BTC-0001",
    "subtitle": "15x10 cm Taç",
    "category": "taclar",
    "categoryLabel": "Taçlar",
    "widthCm": 15,
    "thicknessCm": 10,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif taç, binaların üst kısımlarında klasik ve asil bir görünüm yaratır. Bialine uzmanlığıyla kaliteli malzeme, uzun ömür ve estetik bitiş sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btc_0001.png",
    "featuredOrder": 43
  },
  {
    "id": "btc-0002",
    "code": "BTC-0002",
    "title": "BTC-0002",
    "subtitle": "12x12 cm Taç",
    "category": "taclar",
    "categoryLabel": "Taçlar",
    "widthCm": 12,
    "thicknessCm": 12,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Cephe taçı, yapılara görkemli ve zarif bir üst bitiş sunar. Bialine 2008'den beri güvenilir üretimle dayanıklı, hava koşullarına dirençli ve şık bir elemandır.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btc_0002.png",
    "featuredOrder": 44
  },
  {
    "id": "btc-0003",
    "code": "BTC-0003",
    "title": "BTC-0003",
    "subtitle": "25x17 cm Taç",
    "category": "taclar",
    "categoryLabel": "Taçlar",
    "widthCm": 25,
    "thicknessCm": 17,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif taç, binalara ihtişamlı bir cephe görünümü kazandırır. Bialine kalitesiyle kolay montaj, uzun ömür ve mimari uyum sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btc_0003.png",
    "featuredOrder": 45
  },
  {
    "id": "btc-0004",
    "code": "BTC-0004",
    "title": "BTC-0004",
    "subtitle": "20x10,5 cm Taç",
    "category": "taclar",
    "categoryLabel": "Taçlar",
    "widthCm": 20,
    "thicknessCm": 10.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Modern taç, cephe bitişinde şık ve çağdaş bir detay oluşturur. Bialine 2008'den beri üretim uzmanlığıyla dayanıklı, estetik ve pratik çözüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btc_0004.png",
    "featuredOrder": 46
  },
  {
    "id": "btc-0005",
    "code": "BTC-0005",
    "title": "BTC-0005",
    "subtitle": "20x10,5 cm Taçç",
    "category": "taclar",
    "categoryLabel": "Taçlar",
    "widthCm": 20,
    "thicknessCm": 10.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif taç, cephelerde mükemmel uyum ve bütünlük sağlar. Bialine güvencesiyle yüksek kaliteli malzeme, kolay uygulama ve uzun ömürlü kullanım.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btc_0005.png",
    "featuredOrder": 47
  },
  {
    "id": "btc-0006",
    "code": "BTC-0006",
    "title": "BTC-0006",
    "subtitle": "20x10,5 cm Taç",
    "category": "taclar",
    "categoryLabel": "Taçlar",
    "widthCm": 20,
    "thicknessCm": 10.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Asil taç modelleri, binalara prestij ve zarafet katar. Bialine 2008'den beri uzman ekiple üretilen bu ürün, dayanıklı ve göz alıcıdır.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btc_0006.png",
    "featuredOrder": 48
  },
  {
    "id": "btc-0007",
    "code": "BTC-0007",
    "title": "BTC-0007",
    "subtitle": "270x50x17,5 cm Taç",
    "category": "taclar",
    "categoryLabel": "Taçlar",
    "widthCm": 270,
    "thicknessCm": 50,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Büyük ölçekli taç, anıtsal projelerde görkemli bir cephe bitişi sunar. Bialine kalitesiyle sağlam, uzun ömürlü ve estetik bir çözümdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btc_0007.png",
    "featuredOrder": 49
  },
  {
    "id": "btc-0008",
    "code": "BTC-0008",
    "title": "BTC-0008",
    "subtitle": "270x50x17,5 cm Taç",
    "category": "taclar",
    "categoryLabel": "Taçlar",
    "widthCm": 270,
    "thicknessCm": 50,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Anıtsal taç, büyük binalarda ihtişamlı ve dayanıklı bir üst kaplama sağlar. Bialine 2008'den beri güvenilir üretimle estetik ve sağlamlık.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btc_0008.png",
    "featuredOrder": 50
  },
  {
    "id": "btc-0009",
    "code": "BTC-0009",
    "title": "BTC-0009",
    "subtitle": "200x40x3 cm Taç",
    "category": "taclar",
    "categoryLabel": "Taçlar",
    "widthCm": 200,
    "thicknessCm": 40,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Geniş yüzeyli taç, cephelerde şık ve göz alıcı bir bitiş detayı oluşturur. Bialine uzmanlığıyla dayanıklı, kolay montaj ve uzun ömür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btc_0009.png",
    "featuredOrder": 51
  },
  {
    "id": "bfu-0001",
    "code": "BFU-0001",
    "title": "BFU-0001",
    "subtitle": "8x3 cm Fuga Profili",
    "category": "fuga-profilleri",
    "categoryLabel": "Fuga Profilleri",
    "widthCm": 8,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Fuga profili, cephelerde düzgün çizgiler ve kusursuz derz aralıkları sağlar. Bialine 2008'den beri kaliteli üretimle estetik ve dayanıklı çözüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bfu_0001.png",
    "featuredOrder": 52
  },
  {
    "id": "bfu-0002",
    "code": "BFU-0002",
    "title": "BFU-0002",
    "subtitle": "8x3 cm Fuga Profili",
    "category": "fuga-profilleri",
    "categoryLabel": "Fuga Profilleri",
    "widthCm": 8,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif fuga profili, cephe kaplamada simetri ve estetik sunar. Bialine güvencesiyle kolay uygulanabilir, uzun ömürlü ve hava koşullarına dirençlidir.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bfu_0002.png",
    "featuredOrder": 53
  },
  {
    "id": "bfu-0003",
    "code": "BFU-0003",
    "title": "BFU-0003",
    "subtitle": "8x3 cm Fuga Profili",
    "category": "fuga-profilleri",
    "categoryLabel": "Fuga Profilleri",
    "widthCm": 8,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Modern fuga profili, cephelerde şık ve pürüzsüz bir yüzey görünümü sağlar. Bialine 2008'den beri uzman üretimle dayanıklı ve estetik.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bfu_0003.png",
    "featuredOrder": 54
  },
  {
    "id": "bhr-0001",
    "code": "BHR-0001",
    "title": "BHR-0001",
    "subtitle": "26x12 cm Harpuşta",
    "category": "harpustalar",
    "categoryLabel": "Harpuştalar",
    "widthCm": 26,
    "thicknessCm": 12,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Harpuşta, bina altı cephe korumasında estetik ve sağlamlık sunar. Bialine kalitesiyle su ve darbelere karşı dayanıklı, uzun ömürlü bir çözümdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bhr_0001.png",
    "featuredOrder": 55
  },
  {
    "id": "bhr-0002",
    "code": "BHR-0002",
    "title": "BHR-0002",
    "subtitle": "30x27 cm Harpuşta",
    "category": "harpustalar",
    "categoryLabel": "Harpuştalar",
    "widthCm": 30,
    "thicknessCm": 27,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif harpuşta, geniş yüzeylerde cephe koruması ve şıklık sağlar. Bialine 2008'den beri güvenilir üretimle dayanıklı, estetik ve işlevsel.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bhr_0002.png",
    "featuredOrder": 56
  },
  {
    "id": "bhr-0003",
    "code": "BHR-0003",
    "title": "BHR-0003",
    "subtitle": "22,5x14 cm Harpuşta",
    "category": "harpustalar",
    "categoryLabel": "Harpuştalar",
    "widthCm": 22.5,
    "thicknessCm": 14,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Harpuşta profili, cephe alt detaylarında koruyucu ve dekoratif bir elemandır. Bialine uzmanlığıyla kolay montaj, uzun ömür ve sağlamlık sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bhr_0003.png",
    "featuredOrder": 57
  },
  {
    "id": "bkb-0001",
    "code": "BKB-0001",
    "title": "BKB-0001",
    "subtitle": "15x15x20 cm Köşe Profili Başlığı",
    "category": "kose-profili-basliklari",
    "categoryLabel": "Köşe Profili Başlıkları",
    "widthCm": 15,
    "thicknessCm": 15,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Köşe profili başlığı, cephe köşelerinde koruma ve estetik sağlar. Bialine 2008'den beri kaliteli malzeme ile üretilir, dayanıklı ve şıktır.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkb_0001.png",
    "featuredOrder": 58
  },
  {
    "id": "bkb-0002",
    "code": "BKB-0002",
    "title": "BKB-0002",
    "subtitle": "20x20x20 cm Köşe Profili Başlığı",
    "category": "kose-profili-basliklari",
    "categoryLabel": "Köşe Profili Başlıkları",
    "widthCm": 20,
    "thicknessCm": 20,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif köşe başlığı, cephe köşelerine görkemli ve sağlam bir görünüm katar. Bialine güvencesiyle uzun ömürlü, kolay uygulanabilir ve estetik.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkb_0002.png",
    "featuredOrder": 59
  },
  {
    "id": "bkb-0003",
    "code": "BKB-0003",
    "title": "BKB-0003",
    "subtitle": "25x25x20 cm Köşe Profili Başlığı",
    "category": "kose-profili-basliklari",
    "categoryLabel": "Köşe Profili Başlıkları",
    "widthCm": 25,
    "thicknessCm": 25,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Büyük köşe başlığı, anıtsal yapılarda köşe koruması ve ihtişam sağlar. Bialine 2008'den beri uzman üretimle dayanıklı ve göz alıcı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkb_0003.png",
    "featuredOrder": 60
  },
  {
    "id": "bkb-0004",
    "code": "BKB-0004",
    "title": "BKB-0004",
    "subtitle": "14x14x30 cm Köşe Profili Başlığı",
    "category": "kose-profili-basliklari",
    "categoryLabel": "Köşe Profili Başlıkları",
    "widthCm": 14,
    "thicknessCm": 14,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Köşe profili başlığı, cephe köşelerinde estetik bir bitiş detayı oluşturur. Bialine kalitesiyle sağlam, hava koşullarına dirençli ve uzun ömürlü.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkb_0004.png",
    "featuredOrder": 61
  },
  {
    "id": "bkb-0005",
    "code": "BKB-0005",
    "title": "BKB-0005",
    "subtitle": "19x19x30 cm Köşe Profili Başlığı",
    "category": "kose-profili-basliklari",
    "categoryLabel": "Köşe Profili Başlıkları",
    "widthCm": 19,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif köşe başlığı, mimari projelerde köşe uyumu ve şıklık sunar. Bialine 2008'den beri güvenilir üretimle dayanıklı ve estetik çözüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkb_0005.png",
    "featuredOrder": 62
  },
  {
    "id": "bkb-0006",
    "code": "BKB-0006",
    "title": "BKB-0006",
    "subtitle": "24x24x30 cm Köşe Profili Başlığı",
    "category": "kose-profili-basliklari",
    "categoryLabel": "Köşe Profili Başlıkları",
    "widthCm": 24,
    "thicknessCm": 24,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Görkemli köşe başlığı, büyük binalarda köşe detaylarını tamamlar. Bialine uzmanlığıyla sağlam, kolay montaj ve uzun ömürlü kullanım sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkb_0006.png",
    "featuredOrder": 63
  },
  {
    "id": "bkp-0001",
    "code": "BKP-0001",
    "title": "BKP-0001",
    "subtitle": "10,5x10,5 cm Köşe Profili",
    "category": "kose-profilleri",
    "categoryLabel": "Köşe Profilleri",
    "widthCm": 10.5,
    "thicknessCm": 10.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Köşe profili, cephe köşelerinde düzgün ve estetik hatlar oluşturur. Bialine 2008'den beri kaliteli malzeme ile dayanıklı, pratik ve şık bir çözümdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkp_0001.png",
    "featuredOrder": 64
  },
  {
    "id": "bkp-0002",
    "code": "BKP-0002",
    "title": "BKP-0002",
    "subtitle": "10x10 cm Köşe Profili",
    "category": "kose-profilleri",
    "categoryLabel": "Köşe Profilleri",
    "widthCm": 10,
    "thicknessCm": 10,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif köşe profili, modern cephe tasarımlarında köşe kaplamada ideal. Bialine güvencesiyle uzun ömürlü, kolay uygulanabilir ve estetik.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkp_0002.png",
    "featuredOrder": 65
  },
  {
    "id": "bkp-0003",
    "code": "BKP-0003",
    "title": "BKP-0003",
    "subtitle": "15x15 cm Köşe Profili",
    "category": "kose-profilleri",
    "categoryLabel": "Köşe Profilleri",
    "widthCm": 15,
    "thicknessCm": 15,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Köşe profili, cephe köşelerinde koruma ve şıklığı birleştirir. Bialine 2008'den beri uzman üretimle dayanıklı, sağlam ve hava koşullarına dirençli.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkp_0003.png",
    "featuredOrder": 66
  },
  {
    "id": "bkp-0004",
    "code": "BKP-0004",
    "title": "BKP-0004",
    "subtitle": "20x20 cm Köşe Profili",
    "category": "kose-profilleri",
    "categoryLabel": "Köşe Profilleri",
    "widthCm": 20,
    "thicknessCm": 20,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Büyük köşe profili, görkemli cephelerde köşe kaplamada mükemmeldir. Bialine kalitesiyle kolay montaj, uzun ömür ve estetik görünüm sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkp_0004.png",
    "featuredOrder": 67
  },
  {
    "id": "bkp-0005",
    "code": "BKP-0005",
    "title": "BKP-0005",
    "subtitle": "15x15 cm Köşe Profili",
    "category": "kose-profilleri",
    "categoryLabel": "Köşe Profilleri",
    "widthCm": 15,
    "thicknessCm": 15,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Köşe profili, mimari projelere uyum sağlayan dekoratif bir çözümdür. Bialine 2008'den beri güvenilir üretimle dayanıklı, pratik ve şıktır.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkp_0005.png",
    "featuredOrder": 68
  },
  {
    "id": "bkp-0006",
    "code": "BKP-0006",
    "title": "BKP-0006",
    "subtitle": "20x20 cm Köşe Profili",
    "category": "kose-profilleri",
    "categoryLabel": "Köşe Profilleri",
    "widthCm": 20,
    "thicknessCm": 20,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif köşe profili, cephe köşelerinde etkileyici ve sağlam bir görünüm sunar. Bialine uzmanlığıyla uzun ömürlü, kolay temizlenir ve estetik.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkp_0006.png",
    "featuredOrder": 69
  },
  {
    "id": "bkp-0007",
    "code": "BKP-0007",
    "title": "BKP-0007",
    "subtitle": "10x10 cm Köşe Profili",
    "category": "kose-profilleri",
    "categoryLabel": "Köşe Profilleri",
    "widthCm": 10,
    "thicknessCm": 10,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce köşe profili, cephelerde narin ve şık köşe hatları oluşturur. Bialine 2008'den beri kaliteli malzeme ile dayanıklı ve kolay uygulanabilir.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkp_0007.png",
    "featuredOrder": 70
  },
  {
    "id": "bkp-0008",
    "code": "BKP-0008",
    "title": "BKP-0008",
    "subtitle": "15x15 cm Köşe Profili",
    "category": "kose-profilleri",
    "categoryLabel": "Köşe Profilleri",
    "widthCm": 15,
    "thicknessCm": 15,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Köşe profili, modern mimaride köşe detaylarında zarafet sağlar. Bialine güvencesiyle sağlam, hava koşullarına dirençli ve uzun ömürlü çözüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkp_0008.png",
    "featuredOrder": 71
  },
  {
    "id": "bkp-0009",
    "code": "BKP-0009",
    "title": "BKP-0009",
    "subtitle": "20x20 cm Köşe Profili",
    "category": "kose-profilleri",
    "categoryLabel": "Köşe Profilleri",
    "widthCm": 20,
    "thicknessCm": 20,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif köşe profili, kusursuz cephe köşe kaplama için idealdir. Bialine 2008'den beri uzman üretimle dayanıklı, estetik ve pratik bir elemandır.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkp_0009.png",
    "featuredOrder": 72
  },
  {
    "id": "bks-0001",
    "code": "BKS-0001",
    "title": "BKS-0001",
    "subtitle": "28x13 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 28,
    "thicknessCm": 13,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Kat silmesi, cephelerde yatay hatlar ve modern görünüm sağlar. Bialine kalitesiyle dayanıklı, kolay montaj ve uzun ömürlü dekoratif çözümdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0001.png",
    "featuredOrder": 73
  },
  {
    "id": "bks-0002",
    "code": "BKS-0002",
    "title": "BKS-0002",
    "subtitle": "22x3,5 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 22,
    "thicknessCm": 3.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce kat silmesi, cephelerde şık ve zarif yatay çizgiler oluşturur. Bialine 2008'den beri güvenilir üretimle estetik, sağlam ve hava koşullarına dirençli.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0002.png",
    "featuredOrder": 74
  },
  {
    "id": "bks-0003",
    "code": "BKS-0003",
    "title": "BKS-0003",
    "subtitle": "35x12 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 35,
    "thicknessCm": 12,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Geniş kat silmesi, büyük yüzeylerde etkili ve görkemli bir cephe hattı sağlar. Bialine uzmanlığıyla dayanıklı, kolay uygulanabilir ve şık.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0003.png",
    "featuredOrder": 75
  },
  {
    "id": "bks-0004",
    "code": "BKS-0004",
    "title": "BKS-0004",
    "subtitle": "30x19 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 30,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif kat silmesi, cephelerde güçlü ve belirgin yatay hatlar oluşturur. Bialine 2008'den beri kaliteli malzeme ile uzun ömürlü ve estetik.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0004.png",
    "featuredOrder": 76
  },
  {
    "id": "bks-0005",
    "code": "BKS-0005",
    "title": "BKS-0005",
    "subtitle": "30x16 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 30,
    "thicknessCm": 16,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Modern kat silmesi, çağdaş cephe tasarımlarında vazgeçilmezdir. Bialine güvencesiyle sağlam, kolay montaj ve hava koşullarına dayanıklı çözüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0005.png",
    "featuredOrder": 77
  },
  {
    "id": "bks-0006",
    "code": "BKS-0006",
    "title": "BKS-0006",
    "subtitle": "30x5 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 30,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce profilli kat silmesi, cephelerde minimal ve şık bir görünüm yaratır. Bialine 2008'den beri uzman üretimle dayanıklı, estetik ve pratiktir.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0006.png",
    "featuredOrder": 78
  },
  {
    "id": "bks-0007",
    "code": "BKS-0007",
    "title": "BKS-0007",
    "subtitle": "30x8 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 30,
    "thicknessCm": 8,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Kat silmesi, cephe yatay hatlarında denge ve bütünlük sağlar. Bialine kalitesiyle uzun ömürlü, kolay temizlenir ve hava koşullarına dirençlidir.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0007.png",
    "featuredOrder": 79
  },
  {
    "id": "bks-0008",
    "code": "BKS-0008",
    "title": "BKS-0008",
    "subtitle": "20x8 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 20,
    "thicknessCm": 8,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif kat silmesi, kompakt cephelerde estetik ve işlevselliği birleştirir. Bialine 2008'den beri güvenilir üretimle dayanıklı ve şıktır.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0008.png",
    "featuredOrder": 80
  },
  {
    "id": "bks-0009",
    "code": "BKS-0009",
    "title": "BKS-0009",
    "subtitle": "25x15 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 25,
    "thicknessCm": 15,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Kat silmesi, cephe bölme hatlarında etkileyici ve şık bir görünüm sunar. Bialine uzmanlığıyla kolay montaj, uzun ömür ve estetik bitiş sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0009.png",
    "featuredOrder": 81
  },
  {
    "id": "bks-0010",
    "code": "BKS-0010",
    "title": "BKS-0010",
    "subtitle": "55x15 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 55,
    "thicknessCm": 15,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Büyük kat silmesi, anıtsal projelerde yatay hatlarda ihtişam yaratır. Bialine 2008'den beri kaliteli malzeme ile dayanıklı ve göz alıcıdır.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0010.png",
    "featuredOrder": 82
  },
  {
    "id": "bks-0011",
    "code": "BKS-0011",
    "title": "BKS-0011",
    "subtitle": "31x5 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 31,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce uzun kat silmesi, cephelerde modern ve zarif yatay detaylar oluşturur. Bialine güvencesiyle sağlam, hava koşullarına dirençli ve uzun ömürlü.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0011.png",
    "featuredOrder": 83
  },
  {
    "id": "bks-0012",
    "code": "BKS-0012",
    "title": "BKS-0012",
    "subtitle": "40x10 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 40,
    "thicknessCm": 10,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Kat silmesi, geniş cephelerde yatay denge ve estetik sağlar. Bialine 2008'den beri uzman üretimle dayanıklı, kolay uygulanabilir ve şık bir çözüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0012.png",
    "featuredOrder": 84
  },
  {
    "id": "bks-0013",
    "code": "BKS-0013",
    "title": "BKS-0013",
    "subtitle": "30x17 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 30,
    "thicknessCm": 17,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif kat silmesi, cephe hatlarında güçlü ve estetik bir vurgu yapar. Bialine kalitesiyle uzun ömürlü, kolay temizlenir ve iklim koşullarına dayanıklı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0013.png",
    "featuredOrder": 85
  },
  {
    "id": "bks-0014",
    "code": "BKS-0014",
    "title": "BKS-0014",
    "subtitle": "40x14 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 40,
    "thicknessCm": 14,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Modern kat silmesi, çağdaş cephe kaplamada şık ve işlevsel bir elemandır. Bialine 2008'den beri güvenilir üretimle dayanıklı ve estetik.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0014.png",
    "featuredOrder": 86
  },
  {
    "id": "bks-0015",
    "code": "BKS-0015",
    "title": "BKS-0015",
    "subtitle": "60x14 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 60,
    "thicknessCm": 14,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Anıtsal kat silmesi, büyük binalarda yatay hatlarda görkem sağlar. Bialine uzmanlığıyla sağlam, kolay montaj ve uzun ömürlü kullanım sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0015.png",
    "featuredOrder": 87
  },
  {
    "id": "bks-0016",
    "code": "BKS-0016",
    "title": "BKS-0016",
    "subtitle": "30x10,5 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 30,
    "thicknessCm": 10.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce detaylı kat silmesi, cephelerde modern ve zarif yatay çizgiler oluşturur. Bialine 2008'den beri kaliteli malzeme ile dayanıklı ve şık.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0016.png",
    "featuredOrder": 88
  },
  {
    "id": "bks-0017",
    "code": "BKS-0017",
    "title": "BKS-0017",
    "subtitle": "45x14 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 45,
    "thicknessCm": 14,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Kat silmesi, cephe yatay hatlarında etkileyici ve uyumlu bir görünüm sağlar. Bialine güvencesiyle uzun ömürlü, hava koşullarına dirençli ve estetik.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0017.png",
    "featuredOrder": 89
  },
  {
    "id": "bks-0018",
    "code": "BKS-0018",
    "title": "BKS-0018",
    "subtitle": "100x15 cm Kat Silmesi",
    "category": "kat-silmeleri",
    "categoryLabel": "Kat Silmeleri",
    "widthCm": 100,
    "thicknessCm": 15,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Büyük kat silmesi, geniş cephelerde ihtişamlı ve şık bir yatay bitiş sunar. Bialine 2008'den beri uzman üretimle dayanıklı ve göz alıcı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bks_0018.png",
    "featuredOrder": 90
  },
  {
    "id": "bkt-0001",
    "code": "BKT-0001",
    "title": "BKT-0001",
    "subtitle": "23x19x7,5 Yan Dekor",
    "category": "kilit-taslari",
    "categoryLabel": "Kilit Taşları",
    "widthCm": 23,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Kilit taşı, cephelerde klasik ve tarihi bir estetik oluşturur. Bialine kalitesiyle sağlam, dayanıklı ve mimari projelere karakter katan bir unsurdur.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkt_0001.png",
    "featuredOrder": 91
  },
  {
    "id": "bkt-0002",
    "code": "BKT-0002",
    "title": "BKT-0002",
    "subtitle": "23x19x7,5 Yan Dekor",
    "category": "kilit-taslari",
    "categoryLabel": "Kilit Taşları",
    "widthCm": 23,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif kilit taşı, cephe süslemesinde şık ve göz alıcı bir detaydır. Bialine 2008'den beri güvenilir üretimle uzun ömürlü, estetik ve sağlam.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkt_0002.png",
    "featuredOrder": 92
  },
  {
    "id": "bkt-0003",
    "code": "BKT-0003",
    "title": "BKT-0003",
    "subtitle": "23x19x7,5 Yan Dekor",
    "category": "kilit-taslari",
    "categoryLabel": "Kilit Taşları",
    "widthCm": 23,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Kilit taşı, bina cephelerinde görkemli ve klasik bir bitiş sağlar. Bialine uzmanlığıyla kolay montaj, dayanıklılık ve hava koşullarına direnç.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkt_0003.png",
    "featuredOrder": 93
  },
  {
    "id": "bkt-0004",
    "code": "BKT-0004",
    "title": "BKT-0004",
    "subtitle": "23x19x7,5 Yan Dekor",
    "category": "kilit-taslari",
    "categoryLabel": "Kilit Taşları",
    "widthCm": 23,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif kilit taşı, özgün cephe tasarımlarına uyum sağlar. Bialine 2008'den beri kaliteli malzeme ile üretilir, uzun ömürlü ve estetik çözüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkt_0004.png",
    "featuredOrder": 94
  },
  {
    "id": "bkt-0005",
    "code": "BKT-0005",
    "title": "BKT-0005",
    "subtitle": "23x19x7,5 Yan Dekor",
    "category": "kilit-taslari",
    "categoryLabel": "Kilit Taşları",
    "widthCm": 23,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Kilit taşı, cephe süslemede sağlam ve şık bir elemandır. Bialine güvencesiyle dayanıklı, kolay uygulanabilir ve mimari bütünlüğü tamamlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bkt_0005.png",
    "featuredOrder": 95
  },
  {
    "id": "bmo-0001",
    "code": "BMO-0001",
    "title": "BMO-0001",
    "subtitle": "100x50 cm Motif",
    "category": "motifler",
    "categoryLabel": "Motifler",
    "widthCm": 100,
    "thicknessCm": 50,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Cephe motifi, bina dış cephesinde sanatsal ve özgün bir görünüm sunar. Bialine 2008'den beri uzman üretimle dayanıklı, estetik ve göz alıcı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bmo_0001.png",
    "featuredOrder": 96
  },
  {
    "id": "bmo-0002",
    "code": "BMO-0002",
    "title": "BMO-0002",
    "subtitle": "50x50 cm Motif",
    "category": "motifler",
    "categoryLabel": "Motifler",
    "widthCm": 50,
    "thicknessCm": 50,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif motif, cephe kaplamada şık ve modern bir detay oluşturur. Bialine kalitesiyle kolay montaj, uzun ömür ve hava koşullarına direnç sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bmo_0002.png",
    "featuredOrder": 97
  },
  {
    "id": "bmo-0003",
    "code": "BMO-0003",
    "title": "BMO-0003",
    "subtitle": "50x50 cm Motif",
    "category": "motifler",
    "categoryLabel": "Motifler",
    "widthCm": 50,
    "thicknessCm": 50,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Motif, cephe tasarımında mimari zarafet ve özgünlük katar. Bialine 2008'den beri güvenilir üretimle dayanıklı, pratik ve estetik bir çözümdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bmo_0003.png",
    "featuredOrder": 98
  },
  {
    "id": "bmo-0004",
    "code": "BMO-0004",
    "title": "BMO-0004",
    "subtitle": "80x70 cm Motif",
    "category": "motifler",
    "categoryLabel": "Motifler",
    "widthCm": 80,
    "thicknessCm": 70,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Büyük cephe motifi, geniş yüzeylerde etkileyici ve sanatsal bir görünüm yaratır. Bialine uzmanlığıyla sağlam, uzun ömürlü ve göz alıcı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bmo_0004.png",
    "featuredOrder": 99
  },
  {
    "id": "bmo-0005",
    "code": "BMO-0005",
    "title": "BMO-0005",
    "subtitle": "80x80 cm Motif",
    "category": "motifler",
    "categoryLabel": "Motifler",
    "widthCm": 80,
    "thicknessCm": 80,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Simetrik motif, cephelerde dengeli ve şık bir desen oluşturur. Bialine 2008'den beri kaliteli malzeme ile dayanıklı, kolay uygulanabilir ve estetik.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bmo_0005.png",
    "featuredOrder": 100
  },
  {
    "id": "bpg-0001",
    "code": "BPG-0001",
    "title": "BPG-0001",
    "subtitle": "17X13X100 cm",
    "category": "pimas-gizlemeler",
    "categoryLabel": "Pimaş Gizlemeler",
    "widthCm": 17,
    "thicknessCm": 13,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Pimaş gizleme, cephe borularını estetik şekilde saklayarak temiz bir görünüm sağlar. Bialine güvencesiyle dayanıklı, kolay montaj ve uzun ömür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpg_0001.png",
    "featuredOrder": 101
  },
  {
    "id": "bpg-0002",
    "code": "BPG-0002",
    "title": "BPG-0002",
    "subtitle": "20X16X100 cm",
    "category": "pimas-gizlemeler",
    "categoryLabel": "Pimaş Gizlemeler",
    "widthCm": 20,
    "thicknessCm": 16,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif pimaş gizleme, geniş borularda şık ve pratik bir kaplama sunar. Bialine 2008'den beri uzman üretimle sağlam, hava koşullarına dirençli.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpg_0002.png",
    "featuredOrder": 102
  },
  {
    "id": "bpg-0003",
    "code": "BPG-0003",
    "title": "BPG-0003",
    "subtitle": "17X13X100",
    "category": "pimas-gizlemeler",
    "categoryLabel": "Pimaş Gizlemeler",
    "widthCm": 17,
    "thicknessCm": 13,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Pimaş gizleme, dış cephede kusursuz ve düzgün bir görünüm sağlar. Bialine kalitesiyle kolay uygulanabilir, uzun ömürlü ve estetik bir çözümdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpg_0003.png",
    "featuredOrder": 103
  },
  {
    "id": "bpg-0004",
    "code": "BPG-0004",
    "title": "BPG-0004",
    "subtitle": "20X16X100 cm",
    "category": "pimas-gizlemeler",
    "categoryLabel": "Pimaş Gizlemeler",
    "widthCm": 20,
    "thicknessCm": 16,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Boru gizleme profili, cephe kaplamada pratik ve şık bir yöntemdir. Bialine 2008'den beri güvenilir üretimle dayanıklı, temiz ve düzenli görünüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpg_0004.png",
    "featuredOrder": 104
  },
  {
    "id": "bpy-0001",
    "code": "BPY-0001",
    "title": "BPY-0001",
    "subtitle": "20x19x30 Payanda",
    "category": "payandalar",
    "categoryLabel": "Payandalar",
    "widthCm": 20,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Payanda, cephelerde sağlam destek ve dekoratif görünüm sağlar. Bialine uzmanlığıyla dayanıklı, kolay montaj ve mimari bütünlüğü tamamlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpy_0001.png",
    "featuredOrder": 105
  },
  {
    "id": "bpy-0002",
    "code": "BPY-0002",
    "title": "BPY-0002",
    "subtitle": "10x12x20 Payanda",
    "category": "payandalar",
    "categoryLabel": "Payandalar",
    "widthCm": 10,
    "thicknessCm": 12,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif payanda, kompakt yapılarda estetik ve güçlü bir destek elemanıdır. Bialine 2008'den beri kaliteli malzeme ile uzun ömürlü ve sağlam.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpy_0002.png",
    "featuredOrder": 106
  },
  {
    "id": "bpy-0003",
    "code": "BPY-0003",
    "title": "BPY-0003",
    "subtitle": "15x15x25 Payanda",
    "category": "payandalar",
    "categoryLabel": "Payandalar",
    "widthCm": 15,
    "thicknessCm": 15,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Payanda, cephe tasarımında denge ve şıklık sunar. Bialine güvencesiyle hava koşullarına dirençli, kolay uygulanabilir ve estetik bir çözümdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpy_0003.png",
    "featuredOrder": 107
  },
  {
    "id": "bpy-0004",
    "code": "BPY-0004",
    "title": "BPY-0004",
    "subtitle": "20x24x60 Payanda",
    "category": "payandalar",
    "categoryLabel": "Payandalar",
    "widthCm": 20,
    "thicknessCm": 24,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Büyük payanda, yüksek projelerde görkemli ve sağlam bir destek sağlar. Bialine 2008'den beri uzman üretimle dayanıklı, göz alıcı ve işlevsel.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpy_0004.png",
    "featuredOrder": 108
  },
  {
    "id": "bpy-0005",
    "code": "BPY-0005",
    "title": "BPY-0005",
    "subtitle": "10x25x45 Payanda",
    "category": "payandalar",
    "categoryLabel": "Payandalar",
    "widthCm": 10,
    "thicknessCm": 25,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce payanda, modern cephelerde şık ve zarif bir destek elemanıdır. Bialine kalitesiyle kolay montaj, uzun ömür ve estetik görünüm sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpy_0005.png",
    "featuredOrder": 109
  },
  {
    "id": "bpy-0006",
    "code": "BPY-0006",
    "title": "BPY-0006",
    "subtitle": "12x40x70 Payanda",
    "category": "payandalar",
    "categoryLabel": "Payandalar",
    "widthCm": 12,
    "thicknessCm": 40,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Payanda, büyük ölçekli projelerde dayanıklılık ve estetik birleştirir. Bialine 2008'den beri güvenilir üretimle sağlam, pratik ve göz alıcı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpy_0006.png",
    "featuredOrder": 110
  },
  {
    "id": "bpy-0007",
    "code": "BPY-0007",
    "title": "BPY-0007",
    "subtitle": "20x25x50 Payanda",
    "category": "payandalar",
    "categoryLabel": "Payandalar",
    "widthCm": 20,
    "thicknessCm": 25,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif payanda, cephe destek elemanlarında çağdaş ve şık bir tasarım sunar. Bialine uzmanlığıyla uzun ömürlü, hava koşullarına dirençli.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpy_0007.png",
    "featuredOrder": 111
  },
  {
    "id": "bpy-0008",
    "code": "BPY-0008",
    "title": "BPY-0008",
    "subtitle": "20x30x70 Payanda",
    "category": "payandalar",
    "categoryLabel": "Payandalar",
    "widthCm": 20,
    "thicknessCm": 30,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Payanda, cephelerde etkileyici ve sağlam bir duruş sağlar. Bialine 2008'den beri kaliteli malzeme ile dayanıklı, kolay montaj ve estetik çözüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpy_0008.png",
    "featuredOrder": 112
  },
  {
    "id": "bpy-0009",
    "code": "BPY-0009",
    "title": "BPY-0009",
    "subtitle": "100x45x25 Payanda",
    "category": "payandalar",
    "categoryLabel": "Payandalar",
    "widthCm": 100,
    "thicknessCm": 45,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Büyük payanda, geniş cephelerde görkemli ve güçlü bir destek oluşturur. Bialine güvencesiyle uzun ömürlü, sağlam ve göz alıcı bir elemandır.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bpy_0009.png",
    "featuredOrder": 113
  },
  {
    "id": "bsb-0201",
    "code": "BSB-0201",
    "title": "BSB-0201",
    "subtitle": "20x19x30 Payanda",
    "category": "sutun-baslari",
    "categoryLabel": "Sütun Başları",
    "widthCm": 20,
    "thicknessCm": 19,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Sütun başı, sütunlara klasik ve görkemli bir başlangıç sağlar. Bialine 2008'den beri uzman üretimle dayanıklı, estetik ve mimari uyumludur.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsb_0201.png",
    "featuredOrder": 114
  },
  {
    "id": "bsb-0301",
    "code": "BSB-0301",
    "title": "BSB-0301",
    "subtitle": "10x12x20 Payanda",
    "category": "sutun-baslari",
    "categoryLabel": "Sütun Başları",
    "widthCm": 10,
    "thicknessCm": 12,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif sütun başı, ince detaylarda zarafet ve şıklık sunar. Bialine kalitesiyle kolay montaj, uzun ömür ve hava koşullarına direnç sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsb_0301.png",
    "featuredOrder": 115
  },
  {
    "id": "bsb-0401",
    "code": "BSB-0401",
    "title": "BSB-0401",
    "subtitle": "15x15x25 Payanda",
    "category": "sutun-baslari",
    "categoryLabel": "Sütun Başları",
    "widthCm": 15,
    "thicknessCm": 15,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Sütun başı, sütun kaplamada orantılı ve estetik bir bitiş oluşturur. Bialine 2008'den beri güvenilir üretimle dayanıklı, pratik ve göz alıcı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsb_0401.png",
    "featuredOrder": 116
  },
  {
    "id": "bsb-0501",
    "code": "BSB-0501",
    "title": "BSB-0501",
    "subtitle": "20x24x60 Payanda",
    "category": "sutun-baslari",
    "categoryLabel": "Sütun Başları",
    "widthCm": 20,
    "thicknessCm": 24,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Büyük sütun başı, anıtsal projelerde ihtişamlı ve sağlam bir sütun başlığı sunar. Bialine uzmanlığıyla uzun ömürlü, sağlam ve estetik.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsb_0501.png",
    "featuredOrder": 117
  },
  {
    "id": "bsb-0701",
    "code": "BSB-0701",
    "title": "BSB-0701",
    "subtitle": "BST-0701 uyumlu",
    "category": "sutun-baslari",
    "categoryLabel": "Sütun Başları",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Sütun başı, kanallı sütunlarda mükemmel uyum ve şıklık sağlar. Bialine 2008'den beri kaliteli malzeme ile dayanıklı, kolay uygulanabilir.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsb_0701.png",
    "featuredOrder": 118
  },
  {
    "id": "bsb-0801",
    "code": "BSB-0801",
    "title": "BSB-0801",
    "subtitle": "BST-0401 ve BST-0501 uyumlu",
    "category": "sutun-baslari",
    "categoryLabel": "Sütun Başları",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif sütun başı, düz sütunlarda estetik bitiş ve bütünlük sunar. Bialine güvencesiyle sağlam, hava koşullarına dirençli ve uzun ömürlü.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bsb_0801.png",
    "featuredOrder": 119
  },
  {
    "id": "bst-0101",
    "code": "BST-0101",
    "title": "BST-0101",
    "subtitle": "25X12,5 Düz Sütun",
    "category": "sutunlar",
    "categoryLabel": "Sütunlar",
    "widthCm": 25,
    "thicknessCm": 12.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Düz sütun, klasik ve modern cephe tasarımlarında zarif bir elemandır. Bialine 2008'den beri uzman üretimle dayanıklı, estetik ve mimari uyumlu.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bst_0101.png",
    "featuredOrder": 120
  },
  {
    "id": "bst-0201",
    "code": "BST-0201",
    "title": "BST-0201",
    "subtitle": "25X12,5 Yüvli Sütun",
    "category": "sutunlar",
    "categoryLabel": "Sütunlar",
    "widthCm": 25,
    "thicknessCm": 12.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Yivli sütun, cephelerde derin hatlar ve özgün bir görünüm sağlar. Bialine kalitesiyle kolay montaj, uzun ömür ve hava koşullarına direnç sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bst_0201.png",
    "featuredOrder": 121
  },
  {
    "id": "bst-0301",
    "code": "BST-0301",
    "title": "BST-0301",
    "subtitle": "25X10 Yivli Sütun",
    "category": "sutunlar",
    "categoryLabel": "Sütunlar",
    "widthCm": 25,
    "thicknessCm": 10,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce yivli sütun, modern cephelerde şık ve zarif bir detaydır. Bialine 2008'den beri güvenilir üretimle dayanıklı, pratik ve göz alıcı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bst_0301.png",
    "featuredOrder": 122
  },
  {
    "id": "bst-0401",
    "code": "BST-0401",
    "title": "BST-0401",
    "subtitle": "25x10 Düz Sütun",
    "category": "sutunlar",
    "categoryLabel": "Sütunlar",
    "widthCm": 25,
    "thicknessCm": 10,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Düz sütun, sade ve asil cephe görünümü için idealdir. Bialine uzmanlığıyla sağlam, kolay uygulanabilir ve uzun ömürlü bir çözümdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bst_0401.png",
    "featuredOrder": 123
  },
  {
    "id": "bst-0501",
    "code": "BST-0501",
    "title": "BST-0501",
    "subtitle": "25x10 sütun",
    "category": "sutunlar",
    "categoryLabel": "Sütunlar",
    "widthCm": 25,
    "thicknessCm": 10,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Sütun, modern projelerde zarif ve şık bir cephe elemanıdır. Bialine 2008'den beri kaliteli malzeme ile dayanıklı, estetik ve mimari bütünlük sağlar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bst_0501.png",
    "featuredOrder": 124
  },
  {
    "id": "bst-0601",
    "code": "BST-0601",
    "title": "BST-0601",
    "subtitle": "25x10 Oluklu Sütun",
    "category": "sutunlar",
    "categoryLabel": "Sütunlar",
    "widthCm": 25,
    "thicknessCm": 10,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Oluklu sütun, dalgalı hatlarıyla cepheye hareket ve özgünlük katar. Bialine güvencesiyle uzun ömürlü, hava koşullarına dirençli ve göz alıcı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bst_0601.png",
    "featuredOrder": 125
  },
  {
    "id": "bst-0701",
    "code": "BST-0701",
    "title": "BST-0701",
    "subtitle": "25x10 Kanallı Sütun",
    "category": "sutunlar",
    "categoryLabel": "Sütunlar",
    "widthCm": 25,
    "thicknessCm": 10,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Kanallı sütun, dikey çizgilerde şıklık ve modern görünüm sunar. Bialine 2008'den beri uzman üretimle dayanıklı, kolay montaj ve estetik.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bst_0701.png",
    "featuredOrder": 126
  },
  {
    "id": "bst-0801",
    "code": "BST-0801",
    "title": "BST-0801",
    "subtitle": "25x12,5 V Oluklu Sütun",
    "category": "sutunlar",
    "categoryLabel": "Sütunlar",
    "widthCm": 25,
    "thicknessCm": 12.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "V oluklu sütun, keskin hatlarıyla dinamik ve çağdaş bir cephe oluşturur. Bialine kalitesiyle sağlam, pratik ve uzun ömürlü bir çözümdür.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bst_0801.png",
    "featuredOrder": 127
  },
  {
    "id": "btu-0001",
    "code": "BTU-0001",
    "title": "BTU-0001",
    "subtitle": "100x23x8 cm Taç",
    "category": "tac-ustleri",
    "categoryLabel": "Taç Üstleri",
    "widthCm": 100,
    "thicknessCm": 23,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Taç üstü, cephe bitişlerinde mükemmel detay ve estetik sağlar. Bialine 2008'den beri güvenilir üretimle dayanıklı, hava koşullarına dirençli ve şık.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btu_0001.png",
    "featuredOrder": 128
  },
  {
    "id": "btu-0002",
    "code": "BTU-0002",
    "title": "BTU-0002",
    "subtitle": "100x23x8 cm Taç",
    "category": "tac-ustleri",
    "categoryLabel": "Taç Üstleri",
    "widthCm": 100,
    "thicknessCm": 23,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif taç üstü, cephe üst kısmında koruma ve zarafet sunar. Bialine uzmanlığıyla kolay montaj, uzun ömür ve göz alıcı görünüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btu_0002.png",
    "featuredOrder": 129
  },
  {
    "id": "btu-0003",
    "code": "BTU-0003",
    "title": "BTU-0003",
    "subtitle": "100x30x8 cm Taç",
    "category": "tac-ustleri",
    "categoryLabel": "Taç Üstleri",
    "widthCm": 100,
    "thicknessCm": 30,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Büyük taç üstü, geniş cephelerde görkemli ve sağlam bir üst bitiş sağlar. Bialine 2008'den beri kaliteli malzeme ile dayanıklı ve estetik.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/btu_0003.png",
    "featuredOrder": 130
  },
  {
    "id": "akrilik-esasl--dekoratif-kaplama-astar---silikonlu-",
    "code": "Akrilik Esaslı Dekoratif Kaplama Astarı (Silikonlu)",
    "title": "Akrilik Esaslı Dekoratif Kaplama Astarı (Silikonlu)",
    "subtitle": "Akrilik Esaslı Dekoratif Kaplama Astarı (Silikonlu)",
    "category": "isi-yalitim-sistemleri",
    "categoryLabel": "Isı Yalıtım Sistemleri",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Akrilik esaslı dekoratif kaplama astarı, cephe yüzeylerinde üstün yapışma ve dayanıklılık sağlar. Bialine kaliteli ısı yalıtım astarı ile mükemmel zemin.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/Akrilik-Esasli-Dekoratif-Kaplama-Astari-Silikonlu.png",
    "featuredOrder": 131
  },
  {
    "id": "dekoratif-kaplama",
    "code": "Dekoratif Kaplama",
    "title": "Dekoratif Kaplama",
    "subtitle": "Dekoratif Kaplama",
    "category": "isi-yalitim-sistemleri",
    "categoryLabel": "Isı Yalıtım Sistemleri",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif kaplama, dış cephelerde estetik ve koruma sağlayan son kat çözümüdür. Bialine 2008'den beri güvenilir üretimle uzun ömürlü yüzey.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/Dekoratif-Kaplama.png",
    "featuredOrder": 132
  },
  {
    "id": "dekoratif-plaka-yap--t-r-c-s-",
    "code": "Dekoratif Plaka Yapıştırıcısı",
    "title": "Dekoratif Plaka Yapıştırıcısı",
    "subtitle": "Dekoratif Plaka Yapıştırıcısı",
    "category": "isi-yalitim-sistemleri",
    "categoryLabel": "Isı Yalıtım Sistemleri",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif plaka yapıştırıcısı, mantolama plakalarını güvenle ve sağlam yapıştırır. Bialine yüksek performanslı yapıştırıcı ile güvenilir uygulama sunar.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/Dekoratif-Plaka-Yapistiricisi.png",
    "featuredOrder": 133
  },
  {
    "id": "donati-filesi",
    "code": "Donati Filesi",
    "title": "Donati Filesi",
    "subtitle": "Donati Filesi",
    "category": "isi-yalitim-sistemleri",
    "categoryLabel": "Isı Yalıtım Sistemleri",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Donati filesi, ısı yalıtım sistemlerinde çatlakları önleyen dayanıklı bir çözümdür. Bialine kaliteli file ile sağlam sıva yüzeyi elde edin.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/Donati-Filesi.png",
    "featuredOrder": 134
  },
  {
    "id": "elastik-elyafl--s-va",
    "code": "Elastik Elyaflı Sıva",
    "title": "Elastik Elyaflı Sıva",
    "subtitle": "Elastik Elyaflı Sıva",
    "category": "isi-yalitim-sistemleri",
    "categoryLabel": "Isı Yalıtım Sistemleri",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Elastik elyaflı sıva, esnek ve çatlaklara karşı dayanıklı cephe yüzeyleri oluşturur. Bialine 2008'den beri kaliteli sıva ile uzun ömürlü kaplama.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/Elastik-Elyafli-Siva.png",
    "featuredOrder": 135
  },
  {
    "id": "elyafl--is--yal-t-m-s-vas-",
    "code": "Elyaflı Isı Yalıtım Sıvası",
    "title": "Elyaflı Isı Yalıtım Sıvası",
    "subtitle": "Elyaflı Isı Yalıtım Sıvası",
    "category": "isi-yalitim-sistemleri",
    "categoryLabel": "Isı Yalıtım Sistemleri",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Elyaflı ısı yalıtım sıvası, enerji tasarrufu ve dayanıklı cephe kaplaması sağlar. Bialine yüksek performanslı yalıtım sıvası ile konforlu yaşam.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/Elyafli-Isi-Yalitim-Sivasi.png",
    "featuredOrder": 136
  },
  {
    "id": "fileli-pvc-k--e-profili",
    "code": "Fileli PVC Köşe Profili",
    "title": "Fileli PVC Köşe Profili",
    "subtitle": "Fileli PVC Köşe Profili",
    "category": "isi-yalitim-sistemleri",
    "categoryLabel": "Isı Yalıtım Sistemleri",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Fileli PVC köşe profili, cephe köşelerinde sağlam ve düzgün yüzey koruması sunar. Bialine kaliteli köşe profili çözümü ile güvenli köşeler.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/Fileli-PVC-Kose-Profili-.png",
    "featuredOrder": 137
  },
  {
    "id": "is--yalt-m-yap--t-r-c-s-",
    "code": "Isı Yaltım Yapıştırıcısı",
    "title": "Isı Yaltım Yapıştırıcısı",
    "subtitle": "Isı Yaltım Yapıştırıcısı",
    "category": "isi-yalitim-sistemleri",
    "categoryLabel": "Isı Yalıtım Sistemleri",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Isı yalıtım yapıştırıcısı, EPS plakalarını güçlü ve güvenli şekilde yapıştırır. Bialine 2008'den beri kaliteli yapıştırıcı ile sağlam yalıtım.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/Isi-Yaltim-Yapistiricisi.png",
    "featuredOrder": 138
  },
  {
    "id": "karbonlu-gri-eps",
    "code": "Karbonlu Gri EPS",
    "title": "Karbonlu Gri EPS",
    "subtitle": "Karbonlu Gri EPS",
    "category": "isi-yalitim-sistemleri",
    "categoryLabel": "Isı Yalıtım Sistemleri",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Karbonlu gri EPS, üstün ısı yalıtım performansı ve düşük ısı iletkenliği sunar. Bialine çevreci ve dayanıklı yalıtım plakası ile enerji verimliliği.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/Karbonlu-Gri-EPS.png",
    "featuredOrder": 139
  },
  {
    "id": "akrilik-esasl--organik-s-va",
    "code": "Akrilik Esaslı Organik Sıva",
    "title": "Akrilik Esaslı Organik Sıva",
    "subtitle": "Akrilik Esaslı Organik Sıva",
    "category": "isi-yalitim-sistemleri",
    "categoryLabel": "Isı Yalıtım Sistemleri",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Akrilik esaslı organik sıva, nefes alan ve estetik cephe kaplama sağlar. Bialine 2008'den beri kaliteli organik sıva ile sağlıklı yüzey.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/akrilik-esasli-organik-siva.png",
    "featuredOrder": 140
  },
  {
    "id": "-izgi-dokulu-dekoratif-kaplama",
    "code": "Çizgi Dokulu Dekoratif Kaplama",
    "title": "Çizgi Dokulu Dekoratif Kaplama",
    "subtitle": "Çizgi Dokulu Dekoratif Kaplama",
    "category": "isi-yalitim-sistemleri",
    "categoryLabel": "Isı Yalıtım Sistemleri",
    "widthCm": 15,
    "thicknessCm": 5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Çizgi dokulu dekoratif kaplama, modern ve özgün cephe tasarımı için idealdir. Bialine uzman dekoratif kaplama çözümü ile çağdaş görünüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/Cizgi-Dokulu-Dekoratif-Kaplama.png",
    "featuredOrder": 141
  },
  {
    "id": "bdn-0001",
    "code": "BDN-0001",
    "title": "BDN-0001",
    "subtitle": "10x3 cm Söve",
    "category": "denizlikler",
    "categoryLabel": "Denizlikler",
    "widthCm": 10,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Denizlik, pencere altlarında estetik ve su tahliyesi sağlayan pratik bir çözümdür. Bialine güvencesiyle dayanıklı, kolay montaj ve uzun ömürlü.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bdn_0001-1.png",
    "featuredOrder": 142
  },
  {
    "id": "bdn-0002",
    "code": "BDN-0002",
    "title": "BDN-0002",
    "subtitle": "15x3 cm Söve",
    "category": "denizlikler",
    "categoryLabel": "Denizlikler",
    "widthCm": 15,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Dekoratif denizlik, geniş pencerelerde şık ve koruyucu bir kaplama sunar. Bialine 2008'den beri uzman üretimle sağlam, hava koşullarına dirençli.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bdn_0002-1.png",
    "featuredOrder": 143
  },
  {
    "id": "bdn-0003",
    "code": "BDN-0003",
    "title": "BDN-0003",
    "subtitle": "20x3 cm Söve",
    "category": "denizlikler",
    "categoryLabel": "Denizlikler",
    "widthCm": 20,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Denizlik, büyük pencere açıklıklarında etkili su yalıtımı ve estetik sağlar. Bialine kalitesiyle kolay uygulanabilir, uzun ömürlü ve pratik çözüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bdn_0003-1.png",
    "featuredOrder": 144
  },
  {
    "id": "bdn-0004",
    "code": "BDN-0004",
    "title": "BDN-0004",
    "subtitle": "10,5x3 cm Söve",
    "category": "denizlikler",
    "categoryLabel": "Denizlikler",
    "widthCm": 10.5,
    "thicknessCm": 3,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "İnce denizlik, pencere alt detaylarında zarif ve işlevsel bir elemandır. Bialine 2008'den beri güvenilir üretimle dayanıklı, şık ve hava koşullarına dayanıklı.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bdn_0004-1.png",
    "featuredOrder": 145
  },
  {
    "id": "bdn-0005",
    "code": "BDN-0005",
    "title": "BDN-0005",
    "subtitle": "15x4,5 cm Söve",
    "category": "denizlikler",
    "categoryLabel": "Denizlikler",
    "widthCm": 15,
    "thicknessCm": 4.5,
    "lengthCm": 200,
    "density": "30 - 32 kg/m³ EPS Çekirdek",
    "coating": "3.0 mm Elastik Akrilik Mineral Harç",
    "fireClass": "B1 Alev İletmez",
    "description": "Geniş denizlik, pencere altında sağlam koruma ve estetik bitiş sağlar. Bialine uzmanlığıyla uzun ömürlü, kolay montaj ve göz alıcı görünüm.",
    "image": "https://bialine.com/wp-content/uploads/2025/09/bdn_0005-1.png",
    "featuredOrder": 146
  }
];

export const ABOUT_MILESTONES = [
  {
    year: '2005',
    title: 'Kuruluş ve İlk İmalat',
    description:
      'İstanbul merkezli kurulan Bialine, dekoratif cephe ve söve imalatında yerel pazarda kaliteli ve güvenilir bir alternatif olarak sektöre ilk adımını attı.',
    tag: 'TEMEL ATILIMI',
    dark: false,
    accent: 'steel',
  },
  {
    year: '2012',
    title: 'Fabrika Modernizasyonu & CNC',
    description:
      '3.500 m² entegre üretim tesisine geçiş yapıldı. Yüksek hızlı 4 eksenli CNC kesim hatları ve otomatik akrilik harç kaplama parkurları devreye alındı.',
    tag: 'ENDÜSTRİYEL DÖNÜŞÜM',
    dark: false,
    accent: 'secondary',
  },
  {
    year: '2018',
    title: 'Uluslararası Sertifikasyonlar',
    description:
      'TÜV ve akredite enstitülerden ISO 9001:2015, CE Uygunluk Belgesi ve EN 13830 giydirme cephe performans onayları alınarak global standart tescillendi.',
    tag: 'GLOBAL ONAYLAR',
    dark: false,
    accent: 'steel',
  },
  {
    year: '2023+',
    title: '500+ Proje & Mühendislik Liderliği',
    description:
      "Türkiye ve yurt dışında 500'ü aşkın prestijli konut, ticari kule ve karma mimari projenin dış kabuk mühendisliği başarıyla teslim edildi.",
    tag: 'PRESTİJ PORTFÖYÜ',
    dark: true,
    accent: 'secondary-container',
  },
];

export const ABOUT_BENTO = [
  {
    badge: 'İleri Teknoloji Tesisi',
    meta: 'ALAN: 3.500 M² KAPALI · YILLIK KAPASİTE: 250.000 M²',
    title: '3.500 m² Kapalı İleri Üretim Tesisi',
    description:
      'İstanbul sanayi havzasında konumlanan modern tesisimiz, iklimlendirilmiş kurutma alanları, hammadde depolama lojistik rampaları ve kesintisiz otomasyon hatlarıyla büyük ölçekli projelere eş zamanlı hizmet sunmaktadır.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAyb_KWn0SItMIQXy5E2vH1JJOEloVOZcZcmv0raXshlQZB2kHzqqwfQF-Z5ujEmcIsVFxvVVMrfFmDMXKiUJf2Z3fJwVUVWlvftfNQbCqU9835JJ15l6kJEn_IrGXf0y7ozdh2KXtvtNImErXS8lY21Lzz1j-o3_0-XbV-UbvcKBAX1qNMXDjXFW7m3L-zPefRohor3oZlT3tB-E6wuefrdROpcISouK00Vy6QMMvL',
    span: 'lg:col-span-7',
    height: 'h-72 sm:h-80',
  },
  {
    badge: 'Mikro Tolerans CNC',
    meta: 'HASSASİYET: ±0.2 MM · AKRİLİK KAPLAMA',
    title: 'Milimetrik CNC & Akrilik Harç Parkuru',
    description:
      'Bialine tescilli polimer akrilik harç formülü ve 4 eksenli CNC kesicilerimiz sayesinde, en karmaşık parametrik cephe desenleri ve korniş profilleri çatlamaya ve iklim koşullarına tam dirençli olarak üretilir.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAH_Z7UWw0iumI-9x7ggml6Dkz6Hk0g-MLl2B99DjodxGaKUFUHYam5HPj3KB3r3ABSLtMc4uDvjk6RG5gVeF1L3rElD-pJH_jKcjeLY45REO5SA9HQOLxk6G6w_goV7GKWZk3iHXPRpoZ5ooJc23z2U-FpvCdbnKcI-Fr-lC7u9GwZ0f5tSkYGHvcNHh2d9SqPiwTm2AcDnTvmSFdRduNXdJyp4gz0ZPGYVWf1-4Ca',
    span: 'lg:col-span-5',
    height: 'h-72 sm:h-80',
  },
  {
    badge: 'Statik & BIM Modelleme',
    meta: '',
    title: 'Statik & Isı Yalıtım Hesaplama Departmanı',
    description:
      'İnşaat ve makine mühendislerinden oluşan teknik ofisimiz; rüzgar yükü analizleri, deprem hareket derzleri, ısı köprüsü (Psi değeri) hesapları ve BIM uyumlu Revit kütüphaneleriyle projeyi imalat öncesi sanal ortamda simüle eder.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDpA9cDgh-539iHbaaDyVOXuWovC0zsGjDbPIOgK1Y2Tvat4BS7hFcYJjbeM3eaphAFADOLACpyC8BsEvW1smgbmBE9UQSP6_gC2hKCxiQPCpAtQtKqA8ECak52rXxvGaBxF-XJ7U9HygR8o5XayVeBuZN2Gzc4PEUBVSrJxiQWfEb7eVf0m2CXwibKTN5CwQzc5BQWOgIU82CQxTGLgWcEE6BXYr_nIwvlWGKNyhnc',
    span: 'lg:col-span-6',
    height: 'h-64',
  },
  {
    badge: 'Sertifikalı Montaj Kadrosu',
    meta: '',
    title: 'Kusursuz Saha Şantiye Montaj Ekipleri',
    description:
      'İSG standartlarına %100 uyumlu, yüksekte çalışma sertifikalı öz kadro montaj ekiplerimiz, şantiye takvimine sadık kalarak lazer nivo hizalamasıyla sıfır hata toleransında uygulama gerçekleştirir.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCYAVS03VQpoKja6NlLh6RQveJvQXT5rGMsF0zpePj2VFKYHRUi7FiCiDrFqQik1vr_4pH12Gixi9zfg4w0HYgwS6Poyz521zKVkU7U4FBbiCCL4gEHYRamwR8v5yxsQYjQijHi8Nf3T2NG15znr9xuACjt_rKgDqhLgpqIu-Cc5jUQw2J3Yn-UHL0_7pK1ApWYs9WlzDhiy3bWa0GHW7fiPD68NIQ31ecyxJZHlhO5',
    span: 'lg:col-span-6',
    height: 'h-64',
  },
];

export const MANAGEMENT_TEAM = [
  {
    name: 'Yük. Müh. Burak Aksoy',
    role: 'Teknik Müdür & Baş Statiker',
    bio: 'İTÜ İnşaat / 18 Yıl Tecrübe',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAfDApthu7_SKVEmf3Q-doDseTr6zv5gUKsxZ6cMmVbkXliDstqlasB8-P45orXFXWhIRvf4RkyHvGhH0eS6s728dg-hybR9ZGsc52uIGQE0zNgiDAOh--SA9DLPJfACbPxCanXZrgE4zKhXUd946xsVsdb8xiFMjM6O0X1kFK2ByDvRrVDTjdJ5pvYq0V5bczh1mRpHPQlzazEck6I3qJwDFn9qrHxAVNO8O2IxyeS',
  },
  {
    name: 'Mimar Selin Erdem',
    role: 'Proje & Tasarım Koordinatörü',
    bio: 'ODTÜ Mimarlık / 14 Yıl Tecrübe',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuARxoNThsudNDZTN_CIdNIwf_GhQlrbja7Nfn1UgwaQ632LLNwsvufRHAjycE0K9Nk3oG9k5S_rp3ogFcsdEnsyoDpkgzGgp-P4T3--doUAzjAnh1SHJTwVYsc2HyYwZSHoFZeqyITJkn6b7SRSsFvtGcfVPXSa5zrz7FFQj7x8xLk5iejFl10nwNohw_kW57ZUfI-boySVSendQ0dRNJLcVE3df-Ait55P2FTnCPoM',
  },
  {
    name: 'Serkan Yılmaz',
    role: 'Fabrika & Üretim Direktörü',
    bio: 'Makine Müh. / 20 Yıl Tecrübe',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCdNumVdQh_hEEEMLnya2V_5vMeeLNExtPvgySE6gywGmFoki3OZ3VpqAfyS9iPoCm5JEvS1krjX00mltQD1YyFAUU0wBSxujIsPUi3giHNEhmdGcaFExXk5kZqmnYbXYI4b1E9jlSXLsHgJBq2BWIQlWYbn2LkAgNx0gc-Px7iyapw3wgvgT4CT9Fgu5N9mW-4wkxmYbHosc0llU_6SbSVZEtaqArhLY42hwyE9srR',
  },
];

export const CERTIFICATIONS = [
  {
    category: 'Yönetim Sistemi',
    title: 'ISO 9001:2015',
    description:
      'Tasarım, imalat ve montaj süreçlerinde uluslararası Kalite Yönetim Sistemi standardına tam akreditasyon.',
    code: 'KOD: TR-QMS-2015-884',
    icon: 'award',
  },
  {
    category: 'Avrupa Uygunluğu',
    title: 'CE Sertifikasyonu',
    description:
      'Avrupa Birliği Yapı Malzemeleri Yönetmeliği (CPR 305/2011/EU) direktiflerine uygunluk beyanı.',
    code: 'REG: 305/2011/AB',
    icon: 'shield',
  },
  {
    category: 'Cephe Standardı',
    title: 'EN 13830 Cephe Normu',
    description:
      'Giydirme cephe sistemlerinde rüzgar yükü direnci, hava geçirimsizliği ve su sızdırmazlık test protokolü.',
    code: 'EN CLASSIFICATION: CLASS CW',
    icon: 'building',
  },
  {
    category: 'Yangın Güvenliği',
    title: 'B1 / A2 Yanmazlık',
    description:
      'DIN 4102 ve EN 13501-1 yangına tepki sınıflandırmasında alev iletmez, damlama yapmaz üstün güvenlik sınıfı.',
    code: 'STANDARD: EN 13501-1: B-s1, d0',
    icon: 'flame',
  },
];

export const CONTACT_FAQS = [
  {
    question: 'Proje keşfi sırasında profil kesitlerini yerinde görebilir miyiz?',
    answer:
      'Evet. Cephe projelendirme ve keşif görüşmelerimizde binanız için önerilen söve, kat silmesi, harpuşta ve cephe kaplama kesitlerini teknik ekibimizle birlikte yerinde incelemeniz için paylaşıyoruz.',
    badge: 'Yerinde Keşif & İnceleme',
  },
  {
    question: 'Yalnızca tekil ürün satışı veya malzeme tedariki yapıyor musunuz?',
    answer:
      'Hayır. Bialine olarak perakende ürün satışı veya yalnızca malzeme tedariki yapmıyoruz. Sitemizde yer alan tüm söve, silme ve cephe profillerini kendi mühendislik, tasarım ve anahtar teslim saha uygulama projelerimizde kullanıyoruz.',
    badge: 'Anahtar Teslim Uygulama',
  },
  {
    question: 'Yangın ve ısı yalıtım sertifikasyonunuz var mı?',
    answer:
      "Uyguladığımız tüm cephe sistemleri A2-s1,d0 veya B1 yanmazlık sınıfı yangın dayanım belgelerine, CE ve ISO 9001 sertifikasyonuna sahiptir; Türkiye Binaların Yangından Korunması Yönetmeliği'ne %100 uyumludur.",
    badge: 'A2 & B1 Sertifikalı Sistemler',
  },
];

export const ALL_FACADE_SOLUTIONS: FacadeSolution[] = [
  ...FACADE_SOLUTIONS,
  LED_FACADE_SYSTEM,
];

export interface FacadeSolutionLayer {
  title: string;
  material: string;
  detail: string;
}

export interface FacadeSolutionDetail {
  heroSubtitle: string;
  overviewHeading: string;
  layers: FacadeSolutionLayer[];
  advantages: { title: string; description: string }[];
  applicationSteps: { step: string; title: string; detail: string }[];
  idealFor: string[];
  relatedCategories: ReferenceProject['category'][];
  showCatalogCta?: boolean;
}

export const FACADE_SOLUTION_DETAILS: Record<string, FacadeSolutionDetail> = {
  dekoratif: {
    heroSubtitle:
      '30 dansite modifiye EPS/XPS çekirdek ve özel mineral dolgulu elastik akrilik zırh kaplama ile binalara yüksek ısı verimliliği ve zamansız mimari kimlik kazandıran söve, kat silmesi ve harpuşta sistemleri.',
    overviewHeading: 'Katmanlı Mühendislik & Mineral Zırh Yapısı',
    layers: [
      {
        title: '01. Yüksek Yoğunluklu Çekirdek',
        material: '30 - 32 kg/m³ EPS / XPS Polistiren',
        detail:
          '4 eksenli CNC tel kesim tezgahlarında ±0.2 mm toleransla şekillendirilen hafif, ısı köprüsü oluşturmayan ve B1 alev iletmez özellikli ana gövde.',
      },
      {
        title: '02. Donatı & Mineral Zırh',
        material: '2.5 - 3.0 mm Polimer Modifiye Akrilik Harç',
        detail:
          'İçerdiği kuvars agregaları ve elastik reçine bağlayıcıları sayesinde darbelere, don-çözünme döngülerine ve termal genleşmelere karşı çatlamayan dış kabuk.',
      },
      {
        title: '03. Su Tahliye & Damlalık Profili',
        material: 'Entegre 12 × 8 mm Alt Damlalık Kanalı',
        detail:
          'Harpuşta ve kat silmelerinin alt yüzeyinde yağmur suyunu duvardan koparan özel oluk geometrisi ile cephe kirlenmesi ve leke oluşumunu engeller.',
      },
      {
        title: '04. UV & İklim Koruma Katmanı',
        material: 'Silikon Esaslı Nefes Alan Dış Cephe Boyası',
        detail:
          'Su buharı geçirgenliği yüksek son kat mineral boya ile cephe nemini dışarı atarken yağış suyunun içeri nüfuz etmesini %100 durdurur.',
      },
    ],
    advantages: [
      {
        title: 'Betona Göre 1/15 Hafiflik',
        description:
          'Prekast veya taş elemanlara kıyasla yapıya ölü yük bindirmez; özellikle restorasyon ve yüksek katlı konutlarda statik güvenliği korur.',
      },
      {
        title: 'Sıfır Isı Köprüsü Performansı',
        description:
          'λ = 0.035 W/mK ısıl iletkenlik değeriyle pencere söveleri ve kolon-kiriş hatlarında ek termal yalıtım sürekliliği sağlar.',
      },
      {
        title: '146+ Standart & Özel CNC Kesit',
        description:
          'BCT, BDS, BKS, BHR, BKT ve payanda serilerinde hazır kalıp seçeneklerinin yanı sıra mimari projeye özel profil imalatı.',
      },
      {
        title: '%300 Elastikiyet & Çatlama Direnci',
        description:
          'Mevsimsel sıcaklık değişimlerinde kılcal çatlak oluşturmayan esnek akrilik harç formülasyonu ile 25+ yıl bakım gerektirmeyen yüzey.',
      },
    ],
    applicationSteps: [
      {
        step: 'Adım 01',
        title: 'Lazer Kot & Aks İşaretleme',
        detail:
          'Uygulama öncesinde tüm kat silmesi, pencere sövesi ve köşe taşı hatları lazer nivo ile milimetrik olarak cepheye işaretlenir.',
      },
      {
        step: 'Adım 02',
        title: 'Tam Yüzey Yapıştırma & Ankraj',
        detail:
          'Taraklı mala ile çimento-polimer esaslı söve yapıştırıcısı tam yüzeye çekilir; 25 cm üstü profillerde mekanik dübel takviyesi uygulanır.',
      },
      {
        step: 'Adım 03',
        title: '45° Gönye Kesim & Derz Tesviyesi',
        detail:
          'Köşe birleşimlerinde hassas gönye kesim yapılarak ek yerleri poliüretan mastik ve elastik tamir harcı ile kesintisiz hale getirilir.',
      },
      {
        step: 'Adım 04',
        title: 'Astar & Silikonlu Son Kat Boya',
        detail:
          'Kürleme sonrası akrilik astar ve çift kat UV dayanımlı silikonlu dış cephe boyası ile uygulama teslim edilir.',
      },
    ],
    idealFor: [
      'Çok Katlı Konut & Rezidanslar',
      'Müstakil Villa & Malikaneler',
      'Tarihi Bina Cephe Restorasyonu',
      'Kentsel Dönüşüm & Mantolama Yenilemeleri',
    ],
    relatedCategories: ['sove'],
    showCatalogCta: true,
  },
  aluminyum: {
    heroSubtitle:
      '4 mm PVDF / Lumiflon kaplamalı, yangına dayanıklı mineral dolgulu alüminyum kompozit paneller ve havalandırmalı alüminyum alt konstrüksiyon sistemleri.',
    overviewHeading: 'Havalandırmalı Kompozit Cephe Mimarisi',
    layers: [
      {
        title: '01. Taşıyıcı Ankraj & Isı Bariyeri',
        material: 'L / T Alüminyum Braket + EPDM İzolasyon',
        detail:
          'Betonarme veya çelik strüktüre rüzgar yükü hesaplarına göre kimyasal ve mekanik ankrajlarla sabitlenen ısıl köprü kesicili konsollar.',
      },
      {
        title: '02. Taşyünü Isı & Yangın Yalıtımı',
        material: '80 - 120 mm A1 Sınıfı Cephe Taşyünü',
        detail:
          'Su itici özellikli, siyah cam tülü kaplı yüksek yoğunluklu taşyünü levhalar ile tam ısı, akustik ve yangın güvenliği bariyeri.',
      },
      {
        title: '03. Arka Hava Sirkülasyon Boşluğu',
        material: '40 mm Doğal Baca Etkisi Kanalı',
        detail:
          'Panel ile yalıtım katmanı arasındaki sürekli hava boşluğu sayesinde yaz aylarında güneş ısısını tahliye eder, yoğuşmayı tamamen önler.',
      },
      {
        title: '04. 4mm PVDF Kompozit Kaset Panel',
        material: 'FR / A2 Mineral Çekirdek + Kynar 500 Boya',
        detail:
          'CNC derz açma ve büküm işlemiyle hazırlanan, UV solmazlığına 20 yıl garantili, kendinden temizlenebilen yüksek rijitlikli alüminyum cephe levhası.',
      },
    ],
    advantages: [
      {
        title: '2.4 kN/m² Rüzgar Yükü Mukavemeti',
        description:
          'Yüksek katlı ticari kulelerde ve rüzgar koridorlarında düşey ve yatay alüminyum T-profil ızgara ile maksimum statik emniyet.',
      },
      {
        title: 'B-s1, d0 ve A2 Yangın Güvenliği',
        description:
          'Binaların Yangından Korunması Hakkında Yönetmelik kapsamındaki tüm yüksek yapı kriterlerine %100 uygun mineral dolgulu çekirdek.',
      },
      {
        title: 'Sınırsız RAL & Metalik Doku',
        description:
          'Anodize gümüş, antrasit, ahşap dokulu, bronz ve kurumsal marka renklerinde PVDF kaplama alternatifleri.',
      },
      {
        title: 'Modüler Değiştirilebilir Kaset',
        description:
          'Derz kanallı geçme kaset sistemi sayesinde gelecekte herhangi bir tekil panel çevredeki panellere zarar vermeden sökülüp yenilenebilir.',
      },
    ],
    applicationSteps: [
      {
        step: 'Adım 01',
        title: '3D Röleve & Kaset Paftalama',
        detail:
          'Cephe ölçümü lazer tarama ile alınır; derz aralıkları ve panel modülasyonu mimari aks çizimlerine göre optimize edilir.',
      },
      {
        step: 'Adım 02',
        title: 'Alt Konstrüksiyon & Taşyünü Montajı',
        detail:
          '6063 T6 alüminyum düşey taşıyıcılar şakülünde kurulur ve siyah tüllü taşyünü plakalar plastik/çelik pullu dübellerle sabitlenir.',
      },
      {
        step: 'Adım 03',
        title: 'CNC Kaset İmalatı & Klipsleme',
        detail:
          'Fabrikada CNC router tezgahlarında derzleri açılıp köşeleri perçinlenen kaset paneller askı pimleriyle alt profile oturtulur.',
      },
      {
        step: 'Adım 04',
        title: 'EPDM Fitil & Son Kontrol',
        detail:
          'Derz aralarına siyah EPDM fitil veya UV dayanımlı cephe silikonu çekilerek koruyucu folyo sökümü ve yıkama yapılır.',
      },
    ],
    idealFor: [
      'Ticari İş Merkezleri & Plazalar',
      'Hastane, Okul & Kamu Binaları',
      'Otomotiv Showroom & Ticari Mağazalar',
      'Modern Konut Parapet & Saçak Alınları',
    ],
    relatedCategories: ['aluminyum', 'silikon-cam'],
  },
  'silikon-cam': {
    heroSubtitle:
      'Dışarıdan profil görünmeyen kesintisiz cam estetiği, Low-E güneş kontrollü ısıcam üniteleri ve gizli dışa açılır kanat mühendisliği.',
    overviewHeading: 'TS EN 13830 Normunda Strüktürel Cam Cephe',
    layers: [
      {
        title: '01. Termal Kırılmalı Alüminyum Karkas',
        material: '6063 T6 Extrude Alüminyum + Polyamid Bariyer',
        detail:
          'İç ve dış alüminyum profilleri ayıran 24 mm cam elyaf takviyeli polyamid ısı bariyeri ile kondensasyon riskini ortadan kaldıran taşıyıcı sistem.',
      },
      {
        title: '02. Basamaklı Su Tahliye & EPDM Conta',
        material: 'Çift Kademeli Vulkanize EPDM Drenaj Barajı',
        detail:
          'TS EN 13830 RE1200 su sızdırmazlık ve Sınıf 4 (600 Pa) hava geçirimsizlik performansını garantileyen özel köşe contalama sistemi.',
      },
      {
        title: '03. Yüksek Seçicilikli Low-E Isıcam',
        material: '6mm Temperli + 16mm Argon + 6mm Lamine Low-E',
        detail:
          'Solar enerji kazanımını dengeleyen, Ucw ≤ 1.1 W/m²K ısı yalıtımı ve Rw = 42 dB akustik konfor sunan çift veya üç camlı üniteler.',
      },
      {
        title: '04. Strüktürel Silikon Yapıştırma',
        material: 'Dow Corning 993 Çift Bileşenli Silikon',
        detail:
          'İklim kontrollü laboratuvar ortamında cam ünitelerinin alüminyum kaset adaptörlerine yüksek çekme mukavemetiyle yapıştırılması.',
      },
    ],
    advantages: [
      {
        title: 'Kesintisiz Panoramik Şeffaflık',
        description:
          'Dış yüzeyde yalnızca 14 mm ince gölge derzi bırakan yapısıyla binalara monoblok cam kütlesi görünümü kazandırır.',
      },
      {
        title: 'Gizli Kanat Havalandırma',
        description:
          'Dış cephe bütünlüğünü bozmadan dışa paralel veya vasistas açılabilen gizli kanat mekanizmaları ile doğal havalandırma sağlar.',
      },
      {
        title: 'Maksimum Gün Işığı & Enerji Tasarrufu',
        description:
          'Yüksek ışık geçirgenliği sunarken kızılötesi güneş ısısını filtreleyen Low-E kaplama sayesinde yaz soğutma yüklerini %35 azaltır.',
      },
      {
        title: '42 dB Akustik İzolasyon',
        description:
          'Lamine akustik cam kombinasyonları ile kent içi ana arterlerde yer alan ofis ve otellerde sessiz çalışma ortamı yaratır.',
      },
    ],
    applicationSteps: [
      {
        step: 'Adım 01',
        title: 'Statik Hesap & Isıl Analiz',
        detail:
          'Bölgesel rüzgar basıncı, kat yüksekliği ve aks açıklıklarına göre düşey kayıt atalet momenti hesapları hazırlanır.',
      },
      {
        step: 'Adım 02',
        title: 'Karkas & Yangın Bariyeri Montajı',
        detail:
          'Kat döşemelerine ankrajlarla bağlanan düşey-yatay alüminyum kayıtlar kurulur; döşeme alınlarına A1 yangın-duman bariyeri yerleştirilir.',
      },
      {
        step: 'Adım 03',
        title: 'Vakumlu Vinç ile Modül Takma',
        detail:
          'Fabrikada kasetlere strüktürel silikonla yapıştırılıp kürlenen ısıcam paneller vakumlu cam robotları ile güvenle yerine asılır.',
      },
      {
        step: 'Adım 04',
        title: 'Su Testi & Derz İzolasyonu',
        detail:
          'Hava/su tahliye kanalları kontrol edilir, dış derzler UV dayanımlı nötr silikon ile kapatılır ve saha su sızdırmazlık testi uygulanır.',
      },
    ],
    idealFor: [
      'A+ Ofis Kuleleri & İş Merkezleri',
      'Kurumsal Genel Müdürlük Binaları',
      'Otel & Alışveriş Merkezi Atriumları',
      'Üniversite & Teknoloji Kampüsleri',
    ],
    relatedCategories: ['silikon-cam', 'aluminyum'],
  },
  seramik: {
    heroSubtitle:
      'Havalandırmalı alüminyum karkas üzerine görünmeyen gizli klipsli veya kanallı porselen seramik & Sinterflex kaplama ile A1 tam yanmaz ve ömürlük dış kabuk.',
    overviewHeading: 'A1 Tamamen Yanmaz Porselen Cephe Sistemi',
    layers: [
      {
        title: '01. Güçlendirilmiş Alüminyum Karkas',
        material: 'Ağır Hizmet L-Braket & Düşey Taşıyıcı Profil',
        detail:
          '3.0 kN/m² rüzgar emme ve basınç kuvvetine dirençli, termal genleşme yuvalı paslanmaz çelik ankrajlı alt yapı.',
      },
      {
        title: '02. Buhar Geçirgen Su & Rüzgar Örtüsü',
        material: '80 - 120 mm Taşyünü + Nefes Alan Membran',
        detail:
          'Cephe arkasında tam ısı yalıtımı sağlarken taşyünü liflerini dış hava akımlarına karşı koruyan teknik yalıtım katmanı.',
      },
      {
        title: '03. Gizli Kanallı / Agraf Klips Bağlantısı',
        material: 'Paslanmaz Inox / Alüminyum Agraf Klips',
        detail:
          'Seramik yüzeyinde hiçbir vida veya metal çıkıntı göstermeyen, levha arkasındaki kırlangıç kanala kilitlenen hassas mekanik tespit.',
      },
      {
        title: '04. %0.05 Su Emme Porselen Levha',
        material: '60×120 / 120×240 cm Sinterflex & Granit Seramik',
        detail:
          'Asit yağmurlarına, aşırı dona, çizilmeye ve güneş ışığına karşı rengi asla solmayan, A1 sınıfı tamamen yanmaz mimari yüzey.',
      },
    ],
    advantages: [
      {
        title: 'A1 Sınıfı Tam Yanmaz Dış Kabuk',
        description:
          'Yüksek katlı binalarda, hastanelerde ve kamusal yapılarda yangın güvenliği açısından en üst sınıf olan A1 standartını sağlar.',
      },
      {
        title: '%0.05 Emmsiz Su Emme Oranı',
        description:
          'Doğal taşlara göre gözeneksiz yapısı sayesinde nem, yosun, don çatlaması ve egzoz kirini yüzeyine işlemeden yağmurla arınır.',
      },
      {
        title: 'Görünmeyen Mekanik Sabitleme',
        description:
          'Kimyasal yapıştırıcı yerine mekanik agraf/klips sistemi kullanıldığı için düşme riski sıfırdır ve yüksek katlarda güvenle uygulanır.',
      },
      {
        title: 'Doğal Traverten, Bazalt & Beton Efektleri',
        description:
          'Doğal mermer, taş veya brüt beton dokusunu çok daha hafif ve homojen porselen plakalarla cepheye yansıtır.',
      },
    ],
    applicationSteps: [
      {
        step: 'Adım 01',
        title: 'Modülasyon & Kesim Planı',
        detail:
          '60×120 veya 120×240 cm plaka ebatları pencere akslarına göre fireyi en aza indirecek şekilde projelendirilir.',
      },
      {
        step: 'Adım 02',
        title: 'Isı Yalıtımı & Yatay Ray Kurulumu',
        detail:
          'Taşyünü yalıtım sonrasında seramik taşıyıcı yatay raylar lazer hizalamasıyla düşey profillere sabitlenir.',
      },
      {
        step: 'Adım 03',
        title: 'Arka Kanal Açma & Güvenlik Filesi',
        detail:
          'Plaka arkalarına CNC kanal açılır veya agraf ankrajları uygulanır; gerekli büyük ebat plakalar güvenlik filesi ile takviye edilir.',
      },
      {
        step: 'Adım 04',
        title: 'Mekanik Askılama & Ayarlama',
        detail:
          'Plakalar yatay raylara takılarak derz aralıkları 4–6 mm sabit mastarlarla dengelenir ve kilit vidaları sıkılır.',
      },
    ],
    idealFor: [
      'Prestijli Villa & Lüks Konut Projeleri',
      'Sağlık Kampüsleri & Hastaneler',
      'Kültür Merkezleri & Kamu Yapıları',
      'Otel & Kurumsal Bina Zemin Katları',
    ],
    relatedCategories: ['seramik', 'aluminyum'],
  },
  'led-profiller': {
    heroSubtitle:
      'Kablo geçiş kanalları ve 6063 eloksallı alüminyum LED soğutucu yuvaları fabrikasyon gömülü dekoratif kat silmeleri, harpuştalar ve gizli ışık profilleri.',
    overviewHeading: 'Gündüz Sade Mimari, Gece İmza Aydınlatma',
    layers: [
      {
        title: '01. Sertleştirilmiş EPS / XPS Söve Gövdesi',
        material: '30 Dansite CNC Şekillendirilmiş Profil',
        detail:
          'Klasik kat silmesi veya modern lineer parapet formunda üretilen, dıştan bakıldığında ışık kaynağını gizleyen mimari gölge profili.',
      },
      {
        title: '02. Eloksallı Alüminyum Termal Soğutucu',
        material: '6063 Eloksal Alüminyum Gömülü Kanal',
        detail:
          'Fabrikada söve yuvasına entegre edilen alüminyum profil, LED şeritlerin ısısını dağıtarak LED ömrünü 50.000+ saate çıkarır.',
      },
      {
        title: '03. IP67 Opal Polikarbonat Difüzör',
        material: 'UV Dayanımlı Toz & Su Geçirmez Kapak',
        detail:
          'Noktasal LED görüntüsünü homojen lineer ışığa dönüştüren, dış ortam yağış ve böcek girişini tamamen kesen koruma kapağı.',
      },
      {
        title: '04. Gizli Enerji & Kablo Geçiş Yolu',
        material: '24V DC Güvenli Hat & Sürücü Kutusu Detayı',
        detail:
          'Cephe üzerinde hiçbir kablo veya buat bırakmayan, profil arkasından buat kutusuna ulaşan temiz elektrik tesisat kanalı.',
      },
    ],
    advantages: [
      {
        title: 'Sıfır Armatür Kirliliği',
        description:
          'Gündüz saatlerinde cephede kaba projektör kasaları veya açık kablolar görünmez; yalnızca zarif bir mimari kat silmesi algılanır.',
      },
      {
        title: 'IP67 Zorlu İklim Koruması',
        description:
          'Yağmur, kar ve yüksek neme karşı tam yalıtımlı kanal yapısı sayesinde dört mevsim kesintisiz aydınlatma sağlar.',
      },
      {
        title: 'Homojen Wall-Washer Işık Huzmesi',
        description:
          '30° ve 60° asimetrik ışık açısı seçenekleriyle kat aralarını ve taç kornişlerini yumuşak bir mimari ışık perdesiyle vurgular.',
      },
      {
        title: '2700K - 4000K & DMX RGBW Uyumu',
        description:
          'Konut projelerinde sıcak gün ışığı, ticari plazalarda ise senaryolu dinamik cephe aydınlatması kurulumuna uygundur.',
      },
    ],
    applicationSteps: [
      {
        step: 'Adım 01',
        title: 'Aydınlatma Senaryosu & Hat Planı',
        detail:
          'Kat silmesi ve saçak altlarında aydınlatılacak akslar belirlenerek 24V trafo besleme noktaları cephe çıkışlarına planlanır.',
      },
      {
        step: 'Adım 02',
        title: 'LED Kanallı Profil Montajı',
        detail:
          'Alüminyum soğutucu kanalı fabrikada yerleştirilmiş Bialine LED söve profilleri cepheye tam yüzeye yapıştırılarak sabitlenir.',
      },
      {
        step: 'Adım 03',
        title: 'IP67 LED & Difüzör Yerleşimi',
        detail:
          'Termal kanala dış mekan silikonlu LED şerit döşenir, soket bağlantıları lehimli/ısı daralmalı makaronla izole edilip difüzör kapatılır.',
      },
      {
        step: 'Adım 04',
        title: 'Gece Kalibrasyonu & Teslimat',
        detail:
          'Gerilim düşümü ve ışık sürekliliği gece testinde kontrol edilerek zaman saati veya otomasyon panosuna bağlanır.',
      },
    ],
    idealFor: [
      'Butik Konut & Prestijli Rezidans Cepheleri',
      'Otel & Restoran Dış Mekan Mimarisi',
      'Ticari Plaza Saçak & Parapet Hatları',
      'Neoklasik Villa Çevre & Bahçe Duvarları',
    ],
    relatedCategories: ['sove', 'aluminyum'],
    showCatalogCta: true,
  },
};

