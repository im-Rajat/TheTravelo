import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { formatINR, type Destination } from '../data/travelData';

export function DestinationCard({
  destination,
  showPrice = false,
}: {
  destination: Destination;
  showPrice?: boolean;
}) {
  return (
    <Link
      to={`/destinations/${destination.slug}`}
      className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-3xl bg-[#0f1f4b] p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
    >
      <img
        src={destination.image}
        alt={destination.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f4b]/90 via-[#0f1f4b]/30 to-transparent" />

      <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition group-hover:bg-[#ff6b4a]">
        <ArrowUpRight className="h-4 w-4" />
      </div>

      <div className="relative z-10 text-white">
        <p className="text-[11px] font-medium text-[#fbbf24]">
          {destination.country} · {destination.activitiesCount} Activities
        </p>
        <h3 className="font-display mt-1 text-2xl font-bold tracking-tight">
          {destination.name}
        </h3>
        {showPrice && (
          <div className="mt-2 flex items-center justify-between border-t border-white/15 pt-2 text-xs">
            <span className="text-white/80">{destination.idealDuration}</span>
            <span className="font-bold text-[#fbbf24]">
              From {formatINR(destination.startingPrice)}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
