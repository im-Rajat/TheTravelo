import { useState } from 'react';
import { FileCheck2, Clock, ShieldCheck, Search, CheckCircle2 } from 'lucide-react';
import { VISA_SERVICES, formatINR } from '../data/travelData';
import { useUI } from '../context/UIContext';

export function VisaPage() {
  const { openInquiry } = useUI();
  const [query, setQuery] = useState('');

  const filtered = VISA_SERVICES.filter((v) => {
    const q = query.trim().toLowerCase();
    return !q || v.country.toLowerCase().includes(q) || v.visaType.toLowerCase().includes(q);
  });

  return (
    <div className="animate-page-in pt-16">
      <section className="bg-teal-deep py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#f4a261]">
            <FileCheck2 className="h-3.5 w-3.5" />
            99% Visa Approval Rate
          </span>
          <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
            Hassle-Free Visa Assistance
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            End-to-end documentation checks, appointment scheduling, and express e-visa processing
            for top global destinations.
          </p>

          <div className="mt-8 flex max-w-md items-center gap-2 rounded-xl bg-white px-4 py-3 text-[#182226] shadow-xl">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country (Dubai, Schengen, UK...)"
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="bg-sand-soft py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {filtered.map((visa) => (
            <article
              key={visa.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-gray-200/70 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={visa.image}
                  alt={visa.country}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e38]/85 via-[#0a2e38]/20 to-transparent" />
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#0f4c5c]">
                    {visa.code}
                  </span>
                  {visa.popular && (
                    <span className="rounded-full bg-[#e07a5f] px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                      Express Popular
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <h2 className="font-display text-xl font-bold">{visa.country}</h2>
                  <p className="text-xs text-[#f4a261]">{visa.visaType}</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#faf7f2] p-3 text-xs">
                  <div>
                    <p className="flex items-center gap-1 text-[10px] font-bold uppercase text-gray-500">
                      <Clock className="h-3 w-3 text-[#e07a5f]" />
                      Processing
                    </p>
                    <p className="mt-0.5 font-semibold text-[#0a2e38]">{visa.processingTime}</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1 text-[10px] font-bold uppercase text-gray-500">
                      <ShieldCheck className="h-3 w-3 text-emerald-600" />
                      Approval
                    </p>
                    <p className="mt-0.5 font-semibold text-emerald-700">{visa.approvalRate}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    Key Documents
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-gray-700">
                    {visa.documents.map((doc) => (
                      <li key={doc} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0f4c5c]" />
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-5">
                  <div>
                    <p className="text-[11px] text-gray-400">Service + Embassy Fee</p>
                    <p className="text-xl font-extrabold text-[#0f4c5c]">{formatINR(visa.fee)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openInquiry({
                        title: `Apply for ${visa.country} Visa`,
                        subtitle: `${visa.visaType} · ${visa.processingTime}`,
                        category: 'Visa',
                        defaultItem: visa.country,
                        priceLabel: formatINR(visa.fee),
                      })
                    }
                    className="rounded-xl bg-[#0f4c5c] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e07a5f]"
                  >
                    Start Filing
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
