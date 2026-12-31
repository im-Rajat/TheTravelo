import { Plane, Clock } from 'lucide-react';
import { formatINR, type FlightDeal } from '../data/travelData';

export function FlightCard({ flight }: { flight: FlightDeal }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-gray-200/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-44 overflow-hidden">
        <img
          src={flight.image}
          alt={`${flight.fromCity} to ${flight.toCity}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f4b]/75 via-[#0f1f4b]/15 to-transparent" />
        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#1d4ed8] shadow-xs">
            {flight.airline}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
              flight.stops === 'Non-stop'
                ? 'bg-emerald-500/90 text-white'
                : 'bg-[#fbbf24] text-[#0f1f4b]'
            }`}
          >
            {flight.stops}
          </span>
        </div>
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs font-medium text-white/95">
          <span>{flight.flightNumber}</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#fbbf24]" />
            {flight.duration}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xl font-extrabold tracking-tight text-[#0f1f4b]">
              {flight.fromCode}
            </p>
            <p className="text-xs text-gray-500">{flight.fromCity}</p>
          </div>
          <div className="flex flex-1 items-center gap-1.5 px-2">
            <span className="h-px flex-1 border-t border-dashed border-gray-300" />
            <Plane className="h-4 w-4 text-[#ff6b4a]" />
            <span className="h-px flex-1 border-t border-dashed border-gray-300" />
          </div>
          <div className="text-right">
            <p className="text-xl font-extrabold tracking-tight text-[#0f1f4b]">
              {flight.toCode}
            </p>
            <p className="text-xs text-gray-500">{flight.toCity}</p>
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-gray-100 pt-3.5">
          <div>
            <span className="inline-block rounded-md bg-[#f4f7fc] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1d4ed8]">
              {flight.cabinClass}
            </span>
            <p className="mt-1.5 text-[11px] font-medium text-gray-500">
              Starting approx. price
            </p>
          </div>
          <div className="text-right">
            <p className="text-xl font-extrabold text-[#1d4ed8]">
              {formatINR(flight.price)}
            </p>
            <p className="text-[11px] font-semibold text-[#ff6b4a]">per pax</p>
          </div>
        </div>
      </div>
    </article>
  );
}
