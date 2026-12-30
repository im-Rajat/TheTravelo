import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  CheckCircle2,
  MapPin,
  Sparkles,
  Phone,
} from 'lucide-react';
import { DESTINATIONS, SITE_CONTACT, formatINR } from '../data/travelData';
import { useUI } from '../context/UIContext';
import { DestinationCard } from '../components/DestinationCard';

export function DestinationDetailPage() {
  const { slug } = useParams();
  const { openInquiry } = useUI();
  const destination = DESTINATIONS.find((d) => d.slug === slug);

  if (!destination) {
    return (
      <div className="mx-auto max-w-3xl px-4 pb-20 pt-36 text-center">
        <h1 className="font-display text-4xl font-bold text-[#0a2e38]">Destination Not Found</h1>
        <p className="mt-3 text-sm text-gray-600">
          We couldn’t locate that destination guide. Explore our full catalog instead.
        </p>
        <Link
          to="/destinations"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0f4c5c] px-6 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Destinations
        </Link>
      </div>
    );
  }

  const related = DESTINATIONS.filter(
    (d) => d.id !== destination.id && d.region === destination.region
  ).slice(0, 4);

  return (
    <div className="animate-page-in pt-16">
      {/* Banner */}
      <section className="relative flex min-h-[420px] items-end bg-[#0a2e38] py-12 text-white">
        <img
          src={destination.image}
          alt={destination.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e38] via-[#0a2e38]/55 to-[#0a2e38]/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/destinations"
            className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-white/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Destinations
          </Link>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#f4a261]">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {destination.country}
            </span>
            <span>·</span>
            <span>{destination.region}</span>
            <span>·</span>
            <span>{destination.activitiesCount} Curated Activities</span>
          </div>
          <h1 className="font-display mt-2 text-4xl font-bold sm:text-5xl lg:text-6xl">
            {destination.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            {destination.tagline}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0a2e38]">Overview</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-base">
                {destination.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl bg-[#faf7f2] p-4">
                  <Calendar className="h-5 w-5 text-[#e07a5f]" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      Best Time to Visit
                    </p>
                    <p className="text-sm font-semibold text-[#0a2e38]">{destination.bestTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#faf7f2] p-4">
                  <Clock className="h-5 w-5 text-[#0f4c5c]" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      Ideal Duration
                    </p>
                    <p className="text-sm font-semibold text-[#0a2e38]">
                      {destination.idealDuration}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-[#0a2e38]">Trip Highlights</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {destination.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-[#0f4c5c]/20 bg-[#faf7f2] px-4 py-2 text-xs font-semibold text-[#0f4c5c]"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-[#0a2e38]">
                Top Activities ({destination.activities.length})
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {destination.activities.map((act) => (
                  <div
                    key={act}
                    className="flex items-start gap-2.5 rounded-2xl border border-gray-200/70 bg-white p-4 shadow-xs"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e07a5f]" />
                    <span className="text-sm font-medium text-[#182226]">{act}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Booking Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-xl">
              <div className="bg-teal-deep p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#f4a261]">
                  Custom Package Starting From
                </p>
                <p className="font-display mt-1 text-3xl font-bold">
                  {formatINR(destination.startingPrice)}
                  <span className="font-sans text-xs font-normal text-white/75"> / person</span>
                </p>
                <p className="mt-1 text-xs text-white/75">{destination.idealDuration} · Twin sharing</p>
              </div>
              <div className="space-y-4 p-6">
                <ul className="space-y-2.5 text-xs text-gray-700">
                  {[
                    'Verified 4★ / 5★ stays with daily breakfast',
                    'Private airport & sightseeing transfers',
                    'Flight & visa assistance included',
                    '24/7 dedicated WhatsApp concierge',
                  ].map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      {perk}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    openInquiry({
                      title: `Plan ${destination.name} Trip`,
                      subtitle: `${destination.idealDuration} custom itinerary`,
                      category: 'Trip',
                      defaultItem: `${destination.name}, ${destination.country}`,
                      priceLabel: `From ${formatINR(destination.startingPrice)} / person`,
                    })
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#e07a5f] py-3 text-sm font-bold text-white transition hover:bg-[#c96449]"
                >
                  <Sparkles className="h-4 w-4" />
                  Request Custom Quote
                </button>

                <a
                  href={SITE_CONTACT.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0f4c5c] py-3 text-sm font-bold text-[#0f4c5c] transition hover:bg-[#0f4c5c] hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  Call {SITE_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Destinations */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-gray-200 pt-14">
            <h2 className="font-display mb-8 text-2xl font-bold text-[#0a2e38] sm:text-3xl">
              More {destination.region} Destinations
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <DestinationCard key={r.id} destination={r} showPrice />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
