import { Link } from 'react-router-dom';
import { Award, Globe2, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="animate-page-in pt-16">
      <section className="bg-teal-deep py-16 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#f4a261]">About THE TRAVELO</p>
          <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
            Crafting Journeys That Stay With You
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            We started THE TRAVELO with one goal: combine wholesale flight access, vetted luxury
            hospitality, and human concierge care so every trip feels effortless from the first
            quote to touchdown back home.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 rounded-3xl bg-[#faf7f2] p-8 text-center md:grid-cols-4">
          {[
            { value: '150+', label: 'Airline Partners' },
            { value: '50+', label: 'Global Destinations' },
            { value: '99%', label: 'Visa Approval Rate' },
            { value: '24/7', label: 'Human Concierge' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-bold text-[#0f4c5c] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Globe2,
              title: 'Global Reach',
              desc: 'Seamless multi-city flights, cruises, and curated itineraries across Asia, Europe, and the Middle East.',
            },
            {
              icon: ShieldCheck,
              title: 'Transparent Quotes',
              desc: 'Line-by-line fare breakdowns with zero hidden agency markups or last-minute surprises.',
            },
            {
              icon: Award,
              title: 'Verified Quality',
              desc: 'Every hotel, houseboat, and transfer partner is personally vetted for safety and comfort.',
            },
            {
              icon: HeartHandshake,
              title: 'Real Advisors',
              desc: 'No endless chatbot loops — reach dedicated specialists directly via phone or WhatsApp.',
            },
          ].map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="rounded-3xl border border-gray-200/70 bg-white p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#faf7f2] text-[#e07a5f]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-display mt-4 text-xl font-bold text-[#0a2e38]">{val.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-gray-600">{val.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 rounded-3xl bg-teal-deep p-10 text-center text-white">
          <h2 className="font-display text-3xl font-bold">Ready for your next escape?</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-white/80">
            Speak with our concierge team today and receive a tailored travel plan in hours.
          </p>
          <Link
            to="/contact-us"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e07a5f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#c96449]"
          >
            Contact Our Team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
