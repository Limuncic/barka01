import { AppCtx } from '../App';
import { businessConfig } from '../data/businessConfig';

export const FaqPage = ({ ctx }: { ctx: AppCtx }) => (
  <main className="mx-auto max-w-4xl space-y-3 px-4 py-10 pb-24 md:pb-10">
    <h1 className="mb-4 text-3xl font-bold">{ctx.tr('faqTitle')}</h1>
    {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
      <details key={n} className="rounded-xl bg-white p-4 shadow-soft">
        <summary className="cursor-pointer font-semibold">{ctx.tr(`faq${n}q`)}</summary>
        <p className="mt-2 text-slate-700">{ctx.tr(`faq${n}a`)}</p>
      </details>
    ))}
    <p>{businessConfig.cancellationPolicy}</p>
  </main>
);
