import { Link } from 'react-router-dom';
import { AppCtx, InquiryPanel } from '../App';
import { businessConfig } from '../data/businessConfig';
import { whatsappLink } from '../utils/contact';

const reviews = [
  '“Perfect day for our family. Calm bays and beautiful stops.”',
  '“Professional skipper, flexible route, and amazing swim spots.”',
  '“Premium and relaxed from start to finish.”',
];

export const HomePage = ({ ctx }: { ctx: AppCtx }) => (
  <main className="mx-auto max-w-6xl space-y-16 px-4 py-10 pb-24 md:pb-10">
    <section className="grid gap-8 rounded-3xl bg-white p-8 shadow-soft md:grid-cols-2">
      <div className="space-y-5"><h1 className="text-4xl font-bold">{ctx.tr('heroTitle')}</h1><p className="text-lg text-slate-700">{ctx.tr('heroSub')}</p><p>{ctx.tr('trustLine')}</p><p className="text-sm">{ctx.tr('typicalDay')}</p><p className="rounded-xl bg-amber-50 p-2 text-sm">{businessConfig.urgencyNote}</p><div className="flex gap-3"><a href={whatsappLink('Hello, I would like to request to book.')} className="rounded-xl bg-[var(--accent)] px-4 py-3 font-semibold text-white">{ctx.tr('ctaWhatsapp')}</a><Link className="rounded-xl border px-4 py-3 font-semibold" to="/contact">{ctx.tr('ctaAvailability')}</Link></div></div>
      <img src="/images/hero.svg" alt="Private boat in Istria coast" className="h-full min-h-80 w-full rounded-3xl object-cover" />
    </section>
    <section><h2 className="mb-2 text-2xl font-semibold">{ctx.tr('socialTitle')}</h2><p className="mb-4 text-slate-600">{ctx.tr('socialMicro')}</p><div className="grid gap-4 md:grid-cols-3">{reviews.map((r,i)=><article key={i} className="rounded-2xl bg-white p-5 shadow-soft"><p>★★★★★</p><p className="mt-2 text-slate-700">{r}</p></article>)}</div></section>
    <section><h2 className="mb-4 text-2xl font-semibold">{ctx.tr('highlightsTitle')}</h2><div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">{['h1','h2','h3','h4','h5','h6'].map(k=><div key={k} className="rounded-2xl bg-white p-5 shadow-soft">{ctx.tr(k)}</div>)}</div></section>
    <section><h2 className="mb-4 text-2xl font-semibold">{ctx.tr('packagesTitle')}</h2><div className="grid gap-4 md:grid-cols-3">{businessConfig.tours.map((tour,idx)=><div key={tour.id} className="rounded-2xl bg-white p-5 shadow-soft"><h3 className="font-semibold">{ctx.tr(idx===0?'fullDay':idx===1?'halfDay':'sunset')}</h3><p>{tour.duration}</p><p>{ctx.tr('maxGuestsLabel')}</p><p>{tour.idealFor}</p><p>{tour.startingPrice}</p><p className="text-sm">{ctx.tr('pricesNote')}</p><div className="mt-3 flex gap-2"><Link to="/contact" className="rounded-lg border px-3 py-2 text-sm">{ctx.tr('ctaAvailability')}</Link><a href={whatsappLink('Hi! Availability?')} className="rounded-lg bg-[var(--accent)] px-3 py-2 text-sm text-white">WhatsApp</a></div></div>)}</div></section>
    <section><h2 className="mb-4 text-2xl font-semibold">{ctx.tr('timelineTitle')}</h2><ol className="space-y-3 rounded-2xl bg-white p-6 shadow-soft">{businessConfig.timeline.map(([time,text])=><li key={time} className="grid grid-cols-[90px_1fr] gap-3 border-b pb-3 last:border-0"><span className="font-semibold text-[var(--accent)]">{time}</span><span>{text}</span></li>)}</ol><p className="mt-2 text-sm text-slate-600">{ctx.tr('timelineFlex')}</p></section>
    <section><h2 className="mb-4 text-2xl font-semibold">{ctx.tr('howTitle')}</h2><div className="grid gap-3 md:grid-cols-3">{['how1','how2','how3'].map((k,i)=><div key={k} className="rounded-2xl bg-white p-5 shadow-soft"><p className="text-sm">0{i+1}</p><p>{ctx.tr(k)}</p></div>)}</div></section>
    <section><h2 className="mb-4 text-2xl font-semibold">{ctx.tr('galleryTitle')}</h2><div className="grid grid-cols-2 gap-3 md:grid-cols-4">{['1','2','3','4'].map(i=><img key={i} src={`/images/gallery-${i}.svg`} alt={`Boat gallery ${i}`} className="h-36 w-full rounded-2xl object-cover" />)}</div><Link to="/gallery" className="mt-4 inline-block underline">{ctx.tr('viewGallery')}</Link></section>
    <section><h2 className="mb-4 text-2xl font-semibold">{ctx.tr('faqTitle')}</h2><div className="space-y-2">{[1,2,3,4,5].map(n=><details key={n} className="rounded-xl bg-white p-4 shadow-soft"><summary className="cursor-pointer font-medium">{ctx.tr(`faq${n}q`)}</summary><p className="mt-2 text-slate-700">{ctx.tr(`faq${n}a`)}</p></details>)}</div><Link className="mt-4 inline-block underline" to="/faq">{ctx.tr('viewAllFaq')}</Link></section>
    <section className="rounded-3xl bg-[var(--text)] p-8 text-center text-white"><h2 className="text-2xl font-semibold">{ctx.tr('finalTitle')}</h2><div className="mt-4 flex justify-center gap-3"><a href={whatsappLink('Hello, ready to book.')} className="rounded-xl bg-[var(--accent)] px-4 py-3 font-semibold">{ctx.tr('ctaWhatsapp')}</a><Link to="/contact" className="rounded-xl border px-4 py-3 font-semibold">{ctx.tr('ctaAvailability')}</Link></div></section>
    <InquiryPanel ctx={ctx} />
  </main>
);
