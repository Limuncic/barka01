import { useState } from 'react';
import { AppCtx } from '../App';

const items = [
  { src: '/images/gallery-1.svg', category: 'Boat', alt: 'Private boat at Marina Vrsar' },
  { src: '/images/gallery-2.svg', category: 'Swimming', alt: 'Guests swimming in clear Adriatic water' },
  { src: '/images/gallery-3.svg', category: 'Snorkeling', alt: 'Snorkeling in calm bay' },
  { src: '/images/gallery-4.svg', category: 'Town Stops', alt: 'Coastal town harbor stop' },
  { src: '/images/gallery-5.svg', category: 'Sunset', alt: 'Golden sunset cruise view' },
  { src: '/images/gallery-6.svg', category: 'Boat', alt: 'Boat deck relaxing area' },
];

export const GalleryPage = ({ ctx }: { ctx: AppCtx }) => {
  const [filter, setFilter] = useState('All');
  const map: Record<string, string> = { All: ctx.tr('galleryFilterAll'), Boat: ctx.tr('galleryFilterBoat'), Swimming: ctx.tr('galleryFilterSwimming'), Snorkeling: ctx.tr('galleryFilterSnorkeling'), 'Town Stops': ctx.tr('galleryFilterTown'), Sunset: ctx.tr('galleryFilterSunset') };
  return <main className="mx-auto max-w-6xl px-4 py-10 pb-24 md:pb-10"><h1 className="mb-6 text-3xl font-bold">{ctx.tr('galleryTitle')}</h1><div className="mb-5 flex flex-wrap gap-2">{Object.keys(map).map(chip=><button key={chip} onClick={()=>setFilter(chip)} className={`rounded-full px-4 py-2 ${filter===chip?'bg-[var(--accent)] text-white':'border bg-white'}`}>{map[chip]}</button>)}</div><div className="grid grid-cols-2 gap-3 md:grid-cols-3">{items.filter(i=>filter==='All' || i.category===filter).map(i=><img key={i.src} src={i.src} alt={i.alt} className="h-48 w-full rounded-2xl object-cover shadow-soft" />)}</div></main>;
};
