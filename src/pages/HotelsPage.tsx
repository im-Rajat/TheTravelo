import { useState } from 'react';
import { Building2, Star, MapPin } from 'lucide-react';
import { HOTELS, formatINR } from '../data/travelData';
import { useUI } from '../context/UIContext';

export function HotelsPage() {
  const { openInquiry } = useUI();
  const [region, setRegion] = useState<'All' | 'Domestic' | 'International'>('All');

  const filtered = HOTELS.filter((h) => region === 'All' || h.region === region);

  return (
    <div className="animate-page-in pt-16">
      <section className="bg-teal-deep py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#f4a261]">
            <Building2 className="h-3.5 w-3.5" />
            Hand-Vetted Stays
          </span>
          <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
            Domestic &amp; International Hotels
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            Boutique city hotels, cliffside villas, and heritage palaces with preferred TRAVELO
            partner rates and complimentary upgrades.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {(['All', 'Domestic', 'International'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRegion(tab)}
                className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                  region === tab
                    ? 'bg-[#e07a5f] text-white'
                    : 'border border-white/25 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-soft py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {filtered.map((hotel) => (
            <article
              key={hotel.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-gray-200/70 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
                  <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0f4c5c]">
                    {hotel.type}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0a2e38]/85 px-2.5 py-1 text-xs font-bold text-[#f4a261]">
                    <Star className="h-3.5 w-3.5 fill-[#f4a261]" />
                    {hotel.rating}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-1 flex items-center gap-0.5">
                  {Array.from({ length: hotel.stars }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#f4a261] text-[#f4a261]" />
                  ))}
                  <span className="ml-1.5 text-[11px] text-gray-500">
                    ({hotel.reviewsCount} reviews)
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#0a2e38]">{hotel.name}</h2>
                <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                  <MapPin className="h-3.5 w-3.5 text-[#e07a5f]" />
                  {hotel.city}, {hotel.country}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {hotel.amenities.map((a) => (
                    <span
                      key={a}
                      className="rounded-lg bg-[#faf7f2] px-2.5 py-1 text-[11px] font-medium text-[#0f4c5c]"
                    >
                      {a}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-5">
                  <div>
                    <p className="text-[11px] text-gray-400">Per night from</p>
                    <p className="text-xl font-extrabold text-[#0f4c5c]">
                      {formatINR(hotel.pricePerNight)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openInquiry({
                        title: 'Reserve Hotel Stay',
                        subtitle: `${hotel.city}, ${hotel.country} · ${hotel.stars}-Star`,
                        category: 'Hotel',
                        defaultItem: hotel.name,
                        priceLabel: `${formatINR(hotel.pricePerNight)} / night`,
                      })
                    }
                    className="rounded-xl bg-[#0f4c5c] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e07a5f]"
                  >
                    Book Stay
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
