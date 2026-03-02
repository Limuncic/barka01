import { AppCtx } from '../App';
import { businessConfig } from '../data/businessConfig';

export const ToursPage = ({ ctx }: { ctx: AppCtx }) => (
  <main className="mx-auto max-w-6xl space-y-8 px-4 py-10 pb-24 md:pb-10">
    <h1 className="text-3xl font-bold">{ctx.tr('toursPageTitle')}</h1>
    <div className="grid gap-4 md:grid-cols-3">{businessConfig.tours.map((tour, idx)=><section key={tour.id} className="rounded-2xl bg-white p-6 shadow-soft"><h2 className="text-xl font-semibold">{ctx.tr(idx===0?'fullDay':idx===1?'halfDay':'sunset')}</h2><p>{tour.duration}</p><p>{ctx.tr('maxGuestsLabel')}</p><p>{tour.idealFor}</p><p className="font-semibold">{tour.startingPrice}</p><p className="text-sm">{ctx.tr('pricesNote')}</p><h3 className="mt-3 font-medium">{ctx.tr('included')}</h3><ul className="list-disc pl-5">{businessConfig.inclusions.map(i=><li key={i}>{i}</li>)}</ul><h3 className="mt-3 font-medium">{ctx.tr('bring')}</h3><ul className="list-disc pl-5"><li>Swimwear</li><li>Towel</li><li>Sun protection</li></ul><h3 className="mt-3 font-medium">{ctx.tr('addons')}</h3><ul className="list-disc pl-5">{tour.addOns.map(a=><li key={a}>{a}</li>)}</ul></section>)}</div>
    <section className="rounded-2xl bg-white p-6 shadow-soft"><h2 className="mb-2 text-xl font-semibold">{ctx.tr('notIncluded')}</h2><ul className="list-disc pl-5">{businessConfig.notIncluded.map(i=><li key={i}>{i}</li>)}</ul><p className="mt-3">{businessConfig.fuelPolicy}</p></section>
  </main>
);
