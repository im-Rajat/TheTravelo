import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { SITE_CONTACT } from '../data/travelData';
import { useUI } from '../context/UIContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { showToast } = useUI();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'info');
      return;
    }
    showToast(`Subscribed ${email} to THE TRAVELO updates!`);
    setEmail('');
  };

  return (
    <footer id="footer" className="bg-[#0f1f4b] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + Subscribe */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" size="footer" />
            </Link>
            <p className="text-xs leading-relaxed text-white/75">
              Handcrafted holidays, luxury ocean cruises, curated boutique hotels, and express visa
              assistance—backed by 24/7 concierge support.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2 pt-1">
              <input
                id="newsletter-email"
                name="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email for updates"
                className="min-w-0 flex-1 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-white/50 focus:border-[#fbbf24] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#ff6b4a] px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-[#e85535]"
              >
                <Send className="h-3.5 w-3.5" />
                Subscribe
              </button>
            </form>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#fbbf24]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-white/80">
              <li>
                <Link to="/destinations" className="transition hover:text-white">
                  Destinations
                </Link>
              </li>
              <li>
                <Link to="/flights" className="transition hover:text-white">
                  Flights
                </Link>
              </li>
              <li>
                <Link to="/visa" className="transition hover:text-white">
                  Visa Assistance
                </Link>
              </li>
              <li>
                <Link to="/cruise" className="transition hover:text-white">
                  Luxury Cruises
                </Link>
              </li>
              <li>
                <Link to="/hotels" className="transition hover:text-white">
                  Hotels &amp; Resorts
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Account */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#fbbf24]">
              Support &amp; Account
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-white/80">
              <li>
                <Link to="/about-us" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/refund-cancellation" className="transition hover:text-white">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-white">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="transition hover:text-white">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Offices */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#fbbf24]">
              Connect With Us
            </h3>
            <a
              href={SITE_CONTACT.phoneHref}
              className="flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#fbbf24]"
            >
              <Phone className="h-4 w-4 text-[#ff6b4a]" />
              {SITE_CONTACT.phoneDisplay}
            </a>
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="flex items-center gap-2 text-xs text-white/80 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#fbbf24]" />
              {SITE_CONTACT.email}
            </a>
            <div className="flex items-center gap-2 pt-1">
              {[
                { label: 'f', title: 'Facebook', href: 'https://facebook.com' },
                { label: 'IG', title: 'Instagram', href: 'https://instagram.com' },
                { label: 'YT', title: 'YouTube', href: 'https://youtube.com' },
                { label: '𝕏', title: 'X', href: 'https://x.com' },
                { label: 'in', title: 'LinkedIn', href: 'https://linkedin.com' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.title}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[11px] font-bold text-white/85 transition hover:border-[#ff6b4a] hover:bg-[#ff6b4a] hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#fbbf24]">
                <MapPin className="h-3.5 w-3.5" />
                Office Locations
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-white/70">
                New THE TRAVELO studio locations launching soon.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row">
          <p>Copyright © 2026 THE TRAVELO · All Rights Reserved</p>
          <div className="flex flex-wrap items-center gap-2">
            {['VISA', 'Mastercard', 'AMEX', 'G Pay', 'Apple Pay'].map((badge) => (
              <span
                key={badge}
                className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white/90"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
