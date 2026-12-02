'use client';

import React, { useState } from 'react';
import { Lock, CheckCircle2, Send } from 'lucide-react';

interface QuoteFormProps {
  variant?: 'home' | 'solutions' | 'references';
  defaultSystem?: string;
}

export function QuoteFormSection({
  variant = 'home',
  defaultSystem = 'Dekoratif Söve & Harpuşta',
}: QuoteFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [system, setSystem] = useState(defaultSystem);
  const [area, setArea] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Lütfen ad soyad veya yetkili bilgisini girin.');
      return;
    }
    if (phone.trim().length < 7) {
      setError('Lütfen geçerli bir iletişim numarası girin.');
      return;
    }
    if (variant === 'home' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-pure-white text-on-surface p-8 rounded-sm shadow-xl border border-border-subtle flex flex-col items-center text-center gap-4">
        <div className="w-14 h-14 rounded-full bg-surface-container-low text-steel-accent flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-xl font-bold text-on-surface">
            Talebiniz Bialine Mühendislik Ekibine İletildi
          </h3>
          <p className="text-sm text-on-surface-variant max-w-md">
            Sayın <span className="font-semibold text-on-surface">{fullName}</span>,{' '}
            <span className="font-semibold text-steel-accent">{system}</span> kapsamındaki proje talebiniz kaydedildi. Teknik ofisimiz 24 saat içinde sizinle iletişime geçecektir.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFullName('');
            setPhone('');
            setEmail('');
            setArea('');
            setNotes('');
          }}
          className="mt-2 h-10 px-6 rounded-sm bg-primary-container hover:bg-slate-surface text-pure-white text-sm font-semibold transition-colors"
        >
          Yeni Talep Oluştur
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 rounded-sm bg-error-container text-on-error-container text-xs font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold tracking-[0.1em] text-on-surface uppercase mb-1">
            {variant === 'references' ? 'Ad Soyad / Firma Ünvanı *' : 'Ad Soyad / Yetkili *'}
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={
              variant === 'references'
                ? 'Örn: Mimar Selim Yılmaz / Yılmaz Mimarlık'
                : 'Örn: Ahmet Yılmaz'
            }
            className="w-full h-11 px-4 bg-canvas-light text-on-surface text-[13px] rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-pure-white transition-colors"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold tracking-[0.1em] text-on-surface uppercase mb-1">
            Telefon Numarası *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+90 5XX XXX XX XX"
            className="w-full h-11 px-4 bg-canvas-light text-on-surface text-[13px] rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-pure-white transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {variant === 'home' ? (
          <div>
            <label className="block text-[11px] font-bold tracking-[0.1em] text-on-surface uppercase mb-1">
              E-Posta Adresi *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@sirketiniz.com"
              className="w-full h-11 px-4 bg-canvas-light text-on-surface text-[13px] rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-pure-white transition-colors"
            />
          </div>
        ) : (
          <div>
            <label className="block text-[11px] font-bold tracking-[0.1em] text-on-surface uppercase mb-1">
              Tahmini Metraj (m²)
            </label>
            <input
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="Örn: 2.400 m²"
              className="w-full h-11 px-4 bg-canvas-light text-on-surface text-[13px] rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-pure-white transition-colors"
            />
          </div>
        )}

        <div>
          <label className="block text-[11px] font-bold tracking-[0.1em] text-on-surface uppercase mb-1">
            İlgilenilen Cephe Sistemi
          </label>
          <select
            value={system}
            onChange={(e) => setSystem(e.target.value)}
            className="w-full h-11 px-4 bg-canvas-light text-on-surface text-[13px] rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-pure-white transition-colors"
          >
            <option>Dekoratif Söve & Harpuşta</option>
            <option>Alüminyum Kompozit Cephe</option>
            <option>Silikon Cam Cephe Giydirme</option>
            <option>Seramik / Porselen Havalandırmalı</option>
            <option>LED Kanallı Özel Silmeler</option>
            <option>Tüm Sistemler (Karma Proje)</option>
          </select>
        </div>
      </div>

      {variant !== 'references' && (
        <div>
          <label className="block text-[11px] font-bold tracking-[0.1em] text-on-surface uppercase mb-1">
            Proje Yeri & Tahmini Metraj (m²)
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Örn: İstanbul / Bahçelievler konut projesi, yaklaşık 2.400 m² dış cephe söve ve kaplama işi."
            className="w-full p-4 bg-canvas-light text-on-surface text-[13px] rounded-sm border border-border-subtle focus:outline-none focus:border-steel-accent focus:bg-pure-white transition-colors resize-none"
          />
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <span className="text-[13px] text-on-surface-variant flex items-center gap-1.5">
          <Lock className="w-4 h-4 text-secondary shrink-0" />
          <span>Gizlilik ve KVKK garantisi</span>
        </span>
        <button
          type="submit"
          className="h-12 px-7 bg-primary-container hover:bg-steel-accent text-pure-white text-[14px] font-semibold tracking-[0.03em] rounded-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
        >
          <span>
            {variant === 'solutions'
              ? 'Şartname & Statik Teklif Talebi Gönder'
              : variant === 'references'
              ? 'Teknik Teklif & Fizibilite İste'
              : 'Talep Gönder'}
          </span>
          <Send className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
