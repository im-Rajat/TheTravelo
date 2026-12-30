import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Plane,
  Building2,
  BadgeCheck,
  Compass,
  Headphones,
  FileCheck2,
  Star,
  PenLine,
  Bot,
} from 'lucide-react';
import { DESTINATIONS, FLIGHT_DEALS } from '../data/travelData';
import { FlightCard } from '../components/FlightCard';
import { DestinationCard } from '../components/DestinationCard';
import { useUI } from '../context/UIContext';

const WHY_US = [
  {
    icon: Plane,
    title: 'Competitive Airfares',
    desc: 'Indicative domestic & international airfares per pax with flexible date options.',
  },
  {
    icon: Building2,
    title: 'Verified Stays & Transfers',
    desc: 'Hand-vetted hotels, licensed drivers, and 24/7 on-trip concierge support.',
  },
  {
    icon: BadgeCheck,
    title: 'Transparent Pricing',
    desc: 'Clear approx. fare guidance with competitive partner rates and zero hidden surprises.',
  },
  {
    icon: Compass,
    title: 'Iconic Destinations',
    desc: 'Explore top cities and curated activities across India and around the globe.',
  },
  {
    icon: Headphones,
    title: 'Personalized Concierge',
    desc: 'Dedicated travel advisors tailoring honeymoon, family, and corporate itineraries.',
  },
  {
    icon: FileCheck2,
    title: 'Fast Quotes & Visas',
    desc: 'High-approval visa filing, travel insurance, and rapid WhatsApp support.',
  },
];

export function HomePage() {
  const { testimonials, openFeedback, openBot } = useUI();

  const featuredFlights = FLIGHT_DEALS.slice(0, 6);
  const topDestinations = DESTINATIONS.slice(0, 8);

  return (
    <div className="animate-page-in">
      {/* SECTION 1: Hero (Clean, search moved into floating Assistant Bot) */}
      <section className="relative bg-teal-deep pb-14 pt-24 text-white sm:pb-28 sm:pt-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#f4a261]/10 blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-[#e07a5f]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-[#f4a261] backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Domestic &amp; International Travel Concierge
            </span>

            <h1 className="font-display mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Fly Smarter,
              <br />
              Reach <span className="text-[#e07a5f]">Everywhere.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Indicative flight fares per pax, curated domestic &amp; international holiday
              packages, luxury cruises, hotels, and express visa support by{' '}
              <span className="font-semibold text-white">THE TRAVELO</span>.
            </p>

            {/* Clean CTAs — directs queries to the Assistant Bot */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={openBot}
                className="inline-flex items-center gap-2 rounded-full bg-[#e07a5f] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#c96449]"
              >
                <Bot className="h-4 w-4" />
                Ask Travel Assistant
              </button>
              <Link
                to="/destinations"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white hover:text-[#0a2e38]"
              >
                Explore Destinations
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-3 text-xs text-white/65">
              Use our assistant in the bottom-right corner for Domestic, International &amp; Contact queries.
            </p>

            {/* Stats Row */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 text-xs sm:flex sm:flex-wrap sm:gap-8">
              <div>
                <p className="text-xl font-bold text-white">150+</p>
                <p className="text-white/70">Airlines Worldwide</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#f4a261]">50+</p>
                <p className="text-white/70">Top Destinations</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white">99%</p>
                <p className="text-white/70">Visa Approval Rate</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#f4a261]">24/7</p>
                <p className="text-white/70">Travel Concierge</p>
              </div>
            </div>
          </div>

          {/* Right Column Collage */}
          <div className="hidden grid-cols-2 gap-4 lg:col-span-5 lg:grid">
            <div className="space-y-4 pt-8">
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=700&q=80"
                  alt="Flight above clouds"
                  className="h-60 w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
              <div className="animate-float-gentle rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                <p className="text-xs font-semibold text-[#f4a261]">APPROX. PER PAX FARES</p>
                <p className="mt-1 text-xs leading-relaxed text-white/85">
                  Transparent starting fare ideas for group trips, holidays &amp; flights.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=80"
                  alt="Dubai skyline"
                  className="h-72 w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=700&q=80"
                  alt="London skyline"
                  className="h-36 w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Popular Flight Routes (Indicative approx price per pax, no booking button) */}
      <section className="bg-sand-soft py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#e07a5f]">
                Indicative Airfares · Per Pax
              </p>
              <h2 className="font-display mt-1.5 text-3xl font-bold text-[#0a2e38] sm:text-4xl">
                Popular Flight Routes
              </h2>
            </div>
            <Link
              to="/flights"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f4c5c] transition hover:text-[#e07a5f]"
            >
              View All Flights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredFlights.map((flight) => (
              <FlightCard key={flight.id} flight={flight} />
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-gray-500">
            * Prices shown are approximate starting fares per passenger (pax) and vary by travel
            date and availability. Contact THE TRAVELO or use the assistant bot for live quotes.
          </p>
        </div>
      </section>

      {/* SECTION 3: Top Destinations */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#e07a5f]">
              Handpicked Places
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-bold text-[#0a2e38] sm:text-4xl">
              Top Destinations to Explore
            </h2>
          </div>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f4c5c] transition hover:text-[#e07a5f]"
          >
            View All Destinations
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </section>

      {/* SECTION 4: Why Travelers Choose Us */}
      <section className="bg-teal-deep py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#f4a261]">
                THE TRAVELO Promise
              </p>
              <h2 className="font-display mt-1.5 text-3xl font-bold sm:text-4xl">
                Why Travelers Choose Us
              </h2>
            </div>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white hover:text-[#0a2e38]"
            >
              Contact Our Team
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs transition duration-300 hover:border-[#f4a261]/50 hover:bg-white/10"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e07a5f]/20 text-[#f4a261]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-4 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: Guest Stories */}
      <section className="bg-sand-soft py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#e07a5f]">
                Verified Reviews
              </p>
              <h2 className="font-display mt-1.5 text-3xl font-bold text-[#0a2e38] sm:text-4xl">
                Stories from THE TRAVELO Guests
              </h2>
            </div>
            <button
              type="button"
              onClick={openFeedback}
              className="inline-flex items-center gap-2 rounded-full border border-[#0f4c5c] bg-white px-5 py-2.5 text-xs font-bold text-[#0f4c5c] transition hover:bg-[#0f4c5c] hover:text-white"
            >
              <PenLine className="h-3.5 w-3.5" />
              Write Feedback
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.slice(0, 6).map((t) => (
              <article
                key={t.id}
                className="flex flex-col justify-between rounded-3xl border border-gray-200/70 bg-white p-6 shadow-sm transition hover:shadow-lg"
              >
                <div>
                  <div className="mb-3 flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-[#f4a261] text-[#f4a261]" />
                    ))}
                  </div>
                  <p className="font-display text-3xl leading-none text-[#e07a5f]">“</p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">{t.review}</p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f4c5c] text-sm font-bold text-[#f4a261]">
                    {t.name.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0a2e38]">{t.name}</p>
                    <p className="text-xs text-gray-500">
                      {t.date} · {t.trip}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
