import { useState, useEffect, type FormEvent } from 'react';
import { X, CheckCircle2, Star, Sparkles, ShieldCheck } from 'lucide-react';
import { useUI } from '../context/UIContext';

export function InquiryModal() {
  const { inquiry, closeInquiry, showToast } = useUI();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [travelers, setTravelers] = useState('2');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (inquiry) {
      setSubmitted(false);
    }
  }, [inquiry]);

  if (!inquiry) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast(`${inquiry.category} request received! We’ll contact you shortly.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="animate-fade-in fixed inset-0 bg-[#0a2e38]/65 backdrop-blur-xs"
        onClick={closeInquiry}
      />
      <div className="animate-modal-in relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="bg-teal-deep px-6 py-5 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#f4a261]">
                <Sparkles className="h-3 w-3" />
                {inquiry.category} Concierge
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold">{inquiry.title}</h2>
              {inquiry.subtitle && (
                <p className="mt-1 text-xs text-white/80">{inquiry.subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={closeInquiry}
              aria-label="Close modal"
              className="rounded-full bg-white/10 p-1.5 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          {(inquiry.defaultItem || inquiry.priceLabel) && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs">
              <span className="font-medium text-white">{inquiry.defaultItem}</span>
              {inquiry.priceLabel && (
                <span className="font-bold text-[#f4a261]">{inquiry.priceLabel}</span>
              )}
            </div>
          )}
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
              <h3 className="font-display mt-4 text-2xl font-bold text-[#0a2e38]">
                Request Confirmed!
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-gray-600">
                Thank you, <span className="font-semibold text-[#182226]">{name}</span>. A dedicated
                THE TRAVELO expert will reach out on{' '}
                <span className="font-semibold text-[#0f4c5c]">{phone}</span> with the best quote.
              </p>
              <button
                type="button"
                onClick={closeInquiry}
                className="mt-6 rounded-xl bg-[#0f4c5c] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#0a3642]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Mehta"
                    className="w-full rounded-xl border border-gray-200 bg-[#faf7f2] px-3.5 py-2.5 text-sm focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-gray-200 bg-[#faf7f2] px-3.5 py-2.5 text-sm focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-[#faf7f2] px-3.5 py-2.5 text-sm focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Travelers
                  </label>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-[#faf7f2] px-3.5 py-2.5 text-sm focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
                  >
                    {['1', '2', '3', '4', '5', '6+'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-700">
                  Preferred Travel Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-[#faf7f2] px-3.5 py-2.5 text-sm focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-700">
                  Special Requests / Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred hotel tier, flexible dates, meal preferences..."
                  className="w-full resize-none rounded-xl border border-gray-200 bg-[#faf7f2] px-3.5 py-2.5 text-sm focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#e07a5f] py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#c96449]"
              >
                Request Instant Quote
              </button>
              <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0f4c5c]" />
                Zero hidden charges · Free cancellation guidance
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function FeedbackModal() {
  const { feedbackOpen, closeFeedback, addTestimonial } = useUI();
  const [name, setName] = useState('');
  const [trip, setTrip] = useState('');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');

  if (!feedbackOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !review.trim()) return;
    addTestimonial({
      name: name.trim(),
      trip: trip.trim() || 'THE TRAVELO Holiday',
      rating,
      review: review.trim(),
    });
    setName('');
    setTrip('');
    setRating(5);
    setReview('');
    closeFeedback();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="animate-fade-in fixed inset-0 bg-[#0a2e38]/65 backdrop-blur-xs"
        onClick={closeFeedback}
      />
      <div className="animate-modal-in relative z-10 w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="bg-teal-deep flex items-center justify-between px-6 py-5 text-white">
          <div>
            <h2 className="font-display text-2xl font-bold">Share Your Story</h2>
            <p className="mt-0.5 text-xs text-white/80">Tell fellow travelers about your trip.</p>
          </div>
          <button
            type="button"
            onClick={closeFeedback}
            aria-label="Close feedback modal"
            className="rounded-full bg-white/10 p-1.5 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-700">Your Rating</label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-0.5 transition hover:scale-110"
                >
                  <Star
                    className={`h-7 w-7 ${
                      star <= rating ? 'fill-[#f4a261] text-[#f4a261]' : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700">Your Name *</label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Priya Kapoor"
              className="w-full rounded-xl border border-gray-200 bg-[#faf7f2] px-3.5 py-2.5 text-sm focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700">Trip Taken</label>
            <input
              type="text"
              value={trip}
              onChange={(e) => setTrip(e.target.value)}
              placeholder="e.g. Bali Honeymoon"
              className="w-full rounded-xl border border-gray-200 bg-[#faf7f2] px-3.5 py-2.5 text-sm focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700">Your Review *</label>
            <textarea
              required
              rows={3}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Share what made your journey special..."
              className="w-full resize-none rounded-xl border border-gray-200 bg-[#faf7f2] px-3.5 py-2.5 text-sm focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#e07a5f] py-3 text-sm font-bold text-white transition hover:bg-[#c96449]"
          >
            Publish Review
          </button>
        </form>
      </div>
    </div>
  );
}

export function ToastContainer() {
  const { toasts } = useUI();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-modal-in flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0a2e38] px-4 py-3 text-xs font-semibold text-white shadow-xl"
        >
          <CheckCircle2
            className={`h-4 w-4 shrink-0 ${
              t.type === 'success' ? 'text-[#f4a261]' : 'text-sky-300'
            }`}
          />
          {t.message}
        </div>
      ))}
    </div>
  );
}
