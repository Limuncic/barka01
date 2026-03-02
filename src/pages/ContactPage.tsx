import { InquiryPanel, AppCtx } from '../App';
import { businessConfig } from '../data/businessConfig';
import { whatsappLink } from '../utils/contact';

export const ContactPage = ({ ctx }: { ctx: AppCtx }) => (
  <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 pb-24 md:grid-cols-2 md:pb-10">
    <section className="space-y-4"><h1 className="text-3xl font-bold">{ctx.tr('contactTitle')}</h1><p>{ctx.tr('inquiryFast', { hours: businessConfig.responseTimeHours })}</p><a href={whatsappLink('Hello, checking availability.')} className="inline-block rounded-xl bg-[var(--accent)] px-4 py-3 font-semibold text-white">{ctx.tr('ctaWhatsapp')}</a><a href={`tel:${businessConfig.phone}`} className="block underline">{businessConfig.phone}</a><a href={`mailto:${businessConfig.email}`} className="block underline">{businessConfig.email}</a><p>{businessConfig.meetingPoint}</p><p>{businessConfig.operatingHours}</p><iframe title="Marina Vrsar map" className="h-72 w-full rounded-2xl border" src={businessConfig.mapEmbedUrl} loading="lazy" /></section>
    <InquiryPanel ctx={ctx} />
  </main>
);
