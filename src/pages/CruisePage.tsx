import { Ship, Calendar, Anchor, Star, CheckCircle2 } from 'lucide-react';
import { CRUISE_PACKAGES, formatINR } from '../data/travelData';
import { useUI } from '../context/UIContext';

export function CruisePage() {
  const { openInquiry } = useUI();

  return (
    <div className="animate-page-in pt-16">
      <section className="bg-teal-deep py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#f4a261]">
            <Ship className="h-3.5 w-3.5" />
            Ocean Voyages
          </span>
          <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
            Sail Across Iconic Waters
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            From Arabian Sea weekend cruises to Singapore island hops and Mediterranean itineraries —
            curated cabins with exclusive onboard perks.
          </p>
        </div>
      </section>

      <section className="bg-sand-soft py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {CRUISE_PACKAGES.map((cruise) => (
            <article
              key={cruise.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-gray-200/70 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={cruise.image}
                  alt={cruise.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e38]/80 via-transparent to-transparent" />
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0f4c5c]">
                    {cruise.line}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0a2e38]/80 px-2.5 py-1 text-xs font-bold text-[#f4a261] backdrop-blur-xs">
                    <Star className="h-3.5 w-3.5 fill-[#f4a261]" />
                    {cruise.rating}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h2 className="font-display text-2xl font-bold">{cruise.name}</h2>
                  <p className="mt-1 text-xs text-white/85">{cruise.route}</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-4 text-xs text-gray-600">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Anchor className="h-3.5 w-3.5 text-[#0f4c5c]" />
                    Departs: {cruise.departurePort}
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <Calendar className="h-3.5 w-3.5 text-[#e07a5f]" />
                    {cruise.duration} · {cruise.sailDate}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  {cruise.highlights.map((h) => (
                    <span
                      key={h}
                      className="flex items-center gap-1.5 text-xs text-gray-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      {h}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cruise.cabins.map((cabin) => (
                    <span
                      key={cabin}
                      className="rounded-lg bg-[#faf7f2] px-2.5 py-1 text-[11px] font-semibold text-[#0f4c5c]"
                    >
                      {cabin}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-5">
                  <div>
                    <p className="text-[11px] text-gray-400">Starting cabin fare</p>
                    <p className="text-xl font-extrabold text-[#0f4c5c]">
                      {formatINR(cruise.startingPrice)}
                      <span className="text-xs font-normal text-gray-500"> / guest</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openInquiry({
                        title: 'Enquire About Cruise',
                        subtitle: `${cruise.line} · ${cruise.duration}`,
                        category: 'Cruise',
                        defaultItem: cruise.name,
                        priceLabel: `From ${formatINR(cruise.startingPrice)}`,
                      })
                    }
                    className="rounded-xl bg-[#e07a5f] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#c96449]"
                  >
                    Book Cabin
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
