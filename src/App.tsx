import { useEffect, useMemo, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { businessConfig, themePalette } from './data/businessConfig';
import { Lang, languages } from './data/translations';
import { getInitialLang, LANG_KEY, t } from './utils/i18n';
import { buildInquiryMessage, mailtoLink, whatsappLink } from './utils/contact';
import { HomePage } from './pages/HomePage';
import { ToursPage } from './pages/ToursPage';
import { GalleryPage } from './pages/GalleryPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';

export type AppCtx = { lang: Lang; tr: (key: string, replacements?: Record<string, string | number>) => string };

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const location = useLocation();
  const tr = (key: string, replacements?: Record<string, string | number>) => t(lang, key, replacements);

  useEffect(() => {
    setLang(getInitialLang());
  }, []);

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    const titleMap: Record<string, string> = {
      '/': tr('seoHome'),
      '/tours': tr('seoTours'),
      '/gallery': tr('seoGallery'),
      '/faq': tr('seoFaq'),
      '/contact': tr('seoContact'),
    };
    document.title = `${businessConfig.businessName} | ${titleMap[location.pathname] ?? tr('seoHome')}`;
  }, [location.pathname, lang]);

  useEffect(() => {
    const palette = themePalette[businessConfig.theme];
    document.documentElement.style.setProperty('--bg', palette.bg);
    document.documentElement.style.setProperty('--text', palette.text);
    document.documentElement.style.setProperty('--accent', palette.accent);
    document.documentElement.style.setProperty('--support', palette.support);
  }, []);

  const ctx = useMemo(() => ({ lang, tr }), [lang]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-[var(--bg)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="font-semibold">{businessConfig.businessName}</Link>
          <nav className="hidden gap-4 md:flex">
            <Link to="/">{tr('navHome')}</Link><Link to="/tours">{tr('navTours')}</Link><Link to="/gallery">{tr('navGallery')}</Link><Link to="/faq">{tr('navFaq')}</Link><Link to="/contact">{tr('navContact')}</Link>
          </nav>
          <div className="flex items-center gap-2">
            {languages.map((code) => <button key={code} onClick={() => setLang(code)} className={`rounded px-2 py-1 text-sm ${lang===code?'bg-[var(--accent)] text-white':'border'}`}>{code.toUpperCase()}</button>)}
            <a className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white" href={whatsappLink('Hello, I would like to request a private boat tour.')}>{tr('ctaWhatsapp')}</a>
          </div>
        </div>
      </header>
      <Routes>
        <Route path="/" element={<HomePage ctx={ctx} />} />
        <Route path="/tours" element={<ToursPage ctx={ctx} />} />
        <Route path="/gallery" element={<GalleryPage ctx={ctx} />} />
        <Route path="/faq" element={<FaqPage ctx={ctx} />} />
        <Route path="/contact" element={<ContactPage ctx={ctx} />} />
      </Routes>
      <footer className="border-t border-slate-200 py-8 text-center text-sm">© {new Date().getFullYear()} {businessConfig.businessName}</footer>
      <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 gap-2 border-t bg-white p-3 md:hidden">
        <a className="rounded-xl bg-[var(--accent)] py-3 text-center font-semibold text-white" href={whatsappLink('Hello, I want to request to book.')}>{tr('ctaWhatsapp')}</a>
        <Link className="rounded-xl border py-3 text-center font-semibold" to="/contact">{tr('ctaAvailability')}</Link>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context':'https://schema.org','@type':'LocalBusiness', name: businessConfig.businessName, areaServed: 'Istria, Croatia', telephone: businessConfig.phone, email: businessConfig.email }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context':'https://schema.org','@type':'TouristTrip', name:'Private Boat Day Tour', touristType:'Private group', itinerary: businessConfig.departure }) }} />
    </div>
  );
}

export const InquiryPanel = ({ ctx }: { ctx: AppCtx }) => {
  const [form, setForm] = useState({ name: '', contact: 'WhatsApp', phone: '', email: '', date: '', guests: '2', notes: '' });
  const [status, setStatus] = useState<'idle'|'error'|'success'>('idle');
  const message = buildInquiryMessage(form);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.guests) return setStatus('error');
    window.open(whatsappLink(message), '_blank');
    setStatus('success');
  };
  return <form onSubmit={submit} className="space-y-3 rounded-3xl bg-white p-6 shadow-soft">
    <input className="w-full rounded-xl border p-3" placeholder={ctx.tr('formName')} value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
    <select className="w-full rounded-xl border p-3" value={form.contact} onChange={(e)=>setForm({...form,contact:e.target.value})}><option>{ctx.tr('formContactWhatsapp')}</option><option>{ctx.tr('formContactPhone')}</option><option>{ctx.tr('formContactEmail')}</option></select>
    <input className="w-full rounded-xl border p-3" placeholder={ctx.tr('formPhone')} value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} />
    <input className="w-full rounded-xl border p-3" placeholder={ctx.tr('formEmail')} value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} />
    <input className="w-full rounded-xl border p-3" type="date" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})} />
    <input className="w-full rounded-xl border p-3" type="number" min={1} max={10} value={form.guests} onChange={(e)=>setForm({...form,guests:e.target.value})} />
    <textarea className="w-full rounded-xl border p-3" placeholder={ctx.tr('formNotes')} value={form.notes} onChange={(e)=>setForm({...form,notes:e.target.value})} />
    <p className="text-sm text-slate-600">{ctx.tr('noPayment')}</p>
    <button className="w-full rounded-xl bg-[var(--accent)] p-3 font-semibold text-white">{ctx.tr('formSubmit')}</button>
    <a className="block text-sm underline" href={mailtoLink(message)}>Fallback: mailto</a>
    {status==='error' && <p className="text-red-600">{ctx.tr('formError')}</p>}
    {status==='success' && <p className="text-green-700">{ctx.tr('formSuccess')}</p>}
  </form>;
};
