import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2 } from 'lucide-react';
import { SITE_CONTACT } from '../data/travelData';
import { useUI } from '../context/UIContext';

export function ContactPage() {
  const { showToast } = useUI();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Holiday Package');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast('Message sent! Our concierge team will respond shortly.');
  };

  return (
    <div className="animate-page-in pt-16">
      <section className="bg-teal-deep py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#fbbf24]">
            24/7 Support Desk
          </p>
          <h1 className="font-display mt-2 text-4xl font-bold sm:text-5xl">Contact THE TRAVELO</h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            Have a question about flights, visa documentation, cruises, or a custom family trip?
            Reach out and a specialist will respond promptly.
          </p>
        </div>
      </section>

      <section className="bg-sand-soft py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-gray-200/70 bg-white p-6 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-[#0f1f4b]">Reach Us Directly</h2>
              <div className="mt-5 space-y-4">
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="flex items-center gap-3.5 rounded-2xl bg-[#f4f7fc] p-4 transition hover:bg-[#e8eef9]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1d4ed8] text-[#fbbf24]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase text-gray-500">Call Concierge</p>
                    <p className="text-sm font-bold text-[#0f1f4b]">{SITE_CONTACT.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={SITE_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl bg-[#f4f7fc] p-4 transition hover:bg-[#e8eef9]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase text-gray-500">WhatsApp Instant</p>
                    <p className="text-sm font-bold text-[#0f1f4b]">Chat with an Advisor</p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="flex items-center gap-3.5 rounded-2xl bg-[#f4f7fc] p-4 transition hover:bg-[#e8eef9]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff6b4a] text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase text-gray-500">Email Desk</p>
                    <p className="text-sm font-bold text-[#0f1f4b]">{SITE_CONTACT.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-2xl border border-dashed border-gray-300 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1d4ed8]" />
                  <div>
                    <p className="text-xs font-bold uppercase text-gray-500">Office Locations</p>
                    <p className="mt-0.5 text-xs text-gray-600">
                      New THE TRAVELO studio locations launching soon across major Indian
                      metros.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-gray-200/70 bg-white p-8 shadow-sm">
              {sent ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
                  <h2 className="font-display mt-4 text-3xl font-bold text-[#0f1f4b]">
                    Message Received!
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-gray-600">
                    Thanks, {name}. Our travel team has received your inquiry regarding{' '}
                    <span className="font-semibold text-[#1d4ed8]">{subject}</span> and will get
                    back to you within 2 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="mt-6 rounded-xl bg-[#1d4ed8] px-6 py-2.5 text-sm font-bold text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-[#0f1f4b]">
                    Send Us a Message
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-gray-700">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-gray-200 bg-[#f4f7fc] px-4 py-2.5 text-sm focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-gray-700">
                        Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-gray-200 bg-[#f4f7fc] px-4 py-2.5 text-sm focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-gray-700">
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-gray-200 bg-[#f4f7fc] px-4 py-2.5 text-sm focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-gray-700">
                        Inquiry Topic
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-[#f4f7fc] px-4 py-2.5 text-sm focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
                      >
                        <option>Holiday Package</option>
                        <option>Flight Booking</option>
                        <option>Visa Assistance</option>
                        <option>Luxury Cruise</option>
                        <option>Hotel Reservation</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-700">
                      How can we help? *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share destinations, dates, number of travelers, or special requests..."
                      className="w-full resize-none rounded-xl border border-gray-200 bg-[#f4f7fc] px-4 py-2.5 text-sm focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#ff6b4a] py-3 text-sm font-bold text-white transition hover:bg-[#e85535]"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
