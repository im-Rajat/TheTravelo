import { useState, useMemo } from 'react';
import { Search, Compass } from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';
import { DestinationCard } from '../components/DestinationCard';

export function DestinationsPage() {
  const [region, setRegion] = useState<'All' | 'Domestic' | 'International'>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return DESTINATIONS.filter((d) => {
      const matchesRegion = region === 'All' || d.region === region;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [region, query]);

  return (
    <div className="animate-page-in pt-16">
      <section className="bg-teal-deep py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#fbbf24]">
            <Compass className="h-3.5 w-3.5" />
            Curated Escapes
          </span>
          <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
            Explore All Destinations
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            Handpicked holidays across India and international favorites — complete with verified
            stays, transfers, and local activities.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {(['All', 'Domestic', 'International'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setRegion(tab)}
                  className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                    region === tab
                      ? 'bg-[#ff6b4a] text-white'
                      : 'border border-white/25 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-[#182226] shadow-md sm:w-80">
              <Search className="h-4 w-4 shrink-0 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destination or country..."
                className="w-full bg-transparent text-sm focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-[#f4f7fc] py-16 text-center">
            <p className="font-display text-2xl font-bold text-[#0f1f4b]">No destinations found</p>
            <p className="mt-2 text-sm text-gray-600">Try clearing your search or switching tabs.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setRegion('All');
              }}
              className="mt-5 rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-xs font-bold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((d) => (
              <DestinationCard key={d.id} destination={d} showPrice />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
