import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PlaneTakeoff, PlaneLanding, Search, SlidersHorizontal } from 'lucide-react';
import { FLIGHT_DEALS } from '../data/travelData';
import { FlightCard } from '../components/FlightCard';
import { useUI } from '../context/UIContext';

export function FlightsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openInquiry } = useUI();

  const [from, setFrom] = useState(searchParams.get('from') ?? '');
  const [to, setTo] = useState(searchParams.get('to') ?? '');
  const [cabin, setCabin] = useState(searchParams.get('class') ?? '');
  const [category, setCategory] = useState<'All' | 'Domestic' | 'International'>('All');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc'>('price-asc');

  useEffect(() => {
    setFrom(searchParams.get('from') ?? '');
    setTo(searchParams.get('to') ?? '');
    setCabin(searchParams.get('class') ?? '');
  }, [searchParams]);

  const filtered = useMemo(() => {
    const f = from.trim().toLowerCase();
    const t = to.trim().toLowerCase();
    return FLIGHT_DEALS.filter((fl) => {
      const matchFrom =
        !f || fl.fromCity.toLowerCase().includes(f) || fl.fromCode.toLowerCase().includes(f);
      const matchTo =
        !t || fl.toCity.toLowerCase().includes(t) || fl.toCode.toLowerCase().includes(t);
      const matchCabin = !cabin || fl.cabinClass === cabin;
      const matchCat = category === 'All' || fl.category === category;
      return matchFrom && matchTo && matchCabin && matchCat;
    }).sort((a, b) => (sortBy === 'price-asc' ? a.price - b.price : b.price - a.price));
  }, [from, to, cabin, category, sortBy]);

  const clearAll = () => {
    setFrom('');
    setTo('');
    setCabin('');
    setCategory('All');
    setSearchParams({});
  };

  return (
    <div className="animate-page-in pt-16">
      <section className="bg-teal-deep py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#f4a261]">
            <PlaneTakeoff className="h-3.5 w-3.5" />
            150+ Partner Airlines
          </span>
          <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
            Domestic &amp; International Flights
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            Indicative starting airfares per passenger (pax) across popular domestic and
            international routes. Use the assistant bot for quick route queries or request a live
            quote from our concierge team.
          </p>

          <div className="mt-8 rounded-2xl bg-white p-2.5 text-[#182226] shadow-2xl">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
              <div className="flex items-center gap-2 rounded-xl bg-[#faf7f2] px-3.5 py-2.5 sm:col-span-4">
                <PlaneTakeoff className="h-4 w-4 text-[#0f4c5c]" />
                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="From city or code (DEL, BOM...)"
                  className="w-full bg-transparent text-sm focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-[#faf7f2] px-3.5 py-2.5 sm:col-span-4">
                <PlaneLanding className="h-4 w-4 text-[#e07a5f]" />
                <input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="To city or code (DXB, GOI...)"
                  className="w-full bg-transparent text-sm focus:outline-none"
                />
              </div>
              <div className="flex items-center rounded-xl bg-[#faf7f2] px-3.5 py-2.5 sm:col-span-2">
                <select
                  value={cabin}
                  onChange={(e) => setCabin(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium focus:outline-none"
                >
                  <option value="">All Classes</option>
                  <option value="Economy">Economy</option>
                  <option value="Business">Business</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() =>
                  openInquiry({
                    title: 'Request Custom Flight Quote',
                    subtitle: 'Any route worldwide — corporate & group fares available.',
                    category: 'Flight',
                    defaultItem: from || to ? `${from || 'Origin'} → ${to || 'Destination'}` : undefined,
                  })
                }
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#e07a5f] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#c96449] sm:col-span-2"
              >
                <Search className="h-4 w-4" />
                Get Fare Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-soft py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Domestic', 'International'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    category === tab
                      ? 'bg-[#0f4c5c] text-white'
                      : 'border border-gray-200 bg-white text-gray-700 hover:border-[#0f4c5c]'
                  }`}
                >
                  {tab}
                </button>
              ))}
              <span className="ml-2 text-xs text-gray-500">{filtered.length} routes shown</span>
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'price-asc' | 'price-desc')}
                className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-[#182226] focus:outline-none"
              >
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-gray-200 bg-white py-16 text-center">
              <h2 className="font-display text-2xl font-bold text-[#0a2e38]">
                No indicative routes match that filter
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Our flight desk can still issue live partner fares for any city pair worldwide.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAll}
                  className="rounded-xl border border-gray-200 px-5 py-2.5 text-xs font-bold text-gray-700"
                >
                  Show All Flights
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openInquiry({
                      title: 'Request Custom Route Quote',
                      category: 'Flight',
                      defaultItem: `${from || 'Any Origin'} → ${to || 'Any Destination'}`,
                    })
                  }
                  className="rounded-xl bg-[#e07a5f] px-5 py-2.5 text-xs font-bold text-white"
                >
                  Request Custom Fare
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((fl) => (
                <FlightCard key={fl.id} flight={fl} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
