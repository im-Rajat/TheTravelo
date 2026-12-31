import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Phone,
  Sparkles,
  LogIn,
  Menu,
  X,
  LogOut,
  User as UserIcon,
  MapPin,
} from 'lucide-react';
import { DESTINATIONS, SITE_CONTACT } from '../data/travelData';
import { useUI } from '../context/UIContext';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const { pathname } = useLocation();
  const { openInquiry, user, signOut } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isHeroPage = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDestOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDestOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const solidHeader = scrolled || !isHeroPage;
  const domestic = DESTINATIONS.filter((d) => d.region === 'Domestic');
  const international = DESTINATIONS.filter((d) => d.region === 'International');

  const navLinkClass = (path: string) => {
    const active = pathname === path || (path !== '/' && pathname.startsWith(path));
    if (solidHeader) {
      return `transition hover:text-[#ff6b4a] ${active ? 'text-[#ff6b4a] font-semibold' : 'text-[#182226]'}`;
    }
    return `transition hover:text-[#fbbf24] ${active ? 'text-[#fbbf24] font-semibold' : 'text-white/95'}`;
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          solidHeader
            ? 'border-b border-gray-200/80 bg-white/95 text-[#182226] shadow-sm backdrop-blur-md'
            : 'bg-gradient-to-b from-[#0f1f4b]/80 to-transparent text-white'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" className="shrink-0">
            <BrandLogo variant={solidHeader ? 'dark' : 'light'} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 text-[13px] font-medium lg:flex">
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDestOpen(true)}
              onMouseLeave={() => setDestOpen(false)}
            >
              <Link
                to="/destinations"
                className={`flex items-center gap-1 py-2 ${navLinkClass('/destinations')}`}
              >
                Destinations
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${destOpen ? 'rotate-180' : ''}`}
                />
              </Link>

              {destOpen && (
                <div className="animate-fade-in absolute left-0 top-full w-[420px] pt-2">
                  <div className="rounded-2xl border border-gray-100 bg-white p-5 text-[#182226] shadow-2xl">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="mb-2.5 text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                          Domestic
                        </p>
                        <ul className="space-y-1.5">
                          {domestic.map((d) => (
                            <li key={d.id}>
                              <Link
                                to={`/destinations/${d.slug}`}
                                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-[#f4f7fc] hover:text-[#ff6b4a]"
                              >
                                <MapPin className="h-3.5 w-3.5 text-[#ff6b4a]/80" />
                                {d.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-2.5 text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                          International
                        </p>
                        <ul className="space-y-1.5">
                          {international.map((d) => (
                            <li key={d.id}>
                              <Link
                                to={`/destinations/${d.slug}`}
                                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-[#f4f7fc] hover:text-[#ff6b4a]"
                              >
                                <MapPin className="h-3.5 w-3.5 text-[#1d4ed8]/70" />
                                {d.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-4 border-t border-gray-100 pt-3">
                      <Link
                        to="/destinations"
                        className="text-xs font-semibold text-[#1d4ed8] transition hover:text-[#ff6b4a]"
                      >
                        Explore all {DESTINATIONS.length} destinations →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/flights" className={navLinkClass('/flights')}>
              Flights
            </Link>
            <Link to="/visa" className={navLinkClass('/visa')}>
              Visa
            </Link>
            <Link to="/cruise" className={navLinkClass('/cruise')}>
              Cruise
            </Link>
            <Link to="/hotels" className={navLinkClass('/hotels')}>
              Hotels
            </Link>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={SITE_CONTACT.phoneHref}
              className={`flex items-center gap-1.5 text-xs font-semibold transition hover:text-[#ff6b4a] ${
                solidHeader ? 'text-[#1d4ed8]' : 'text-white/90'
              }`}
            >
              <Phone className="h-3.5 w-3.5" />
              {SITE_CONTACT.phoneDisplay}
            </a>

            <button
              type="button"
              onClick={() =>
                openInquiry({
                  title: 'Plan Your Custom Trip',
                  subtitle: 'Tell us where you want to go — our concierge sends a tailored itinerary within 2 hours.',
                  category: 'Trip',
                })
              }
              className="flex items-center gap-1.5 rounded-full bg-[#ff6b4a] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#e85535]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Plan a Trip
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <span
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                    solidHeader ? 'bg-[#f4f7fc] text-[#1d4ed8]' : 'bg-white/15 text-white'
                  }`}
                >
                  <UserIcon className="h-3.5 w-3.5" />
                  {user.name.split(' ')[0]}
                </span>
                <button
                  type="button"
                  onClick={signOut}
                  aria-label="Sign out"
                  className={`rounded-full p-2 transition hover:text-[#ff6b4a] ${
                    solidHeader ? 'text-gray-600 hover:bg-gray-100' : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    solidHeader
                      ? 'text-[#182226] hover:bg-gray-100'
                      : 'text-white/95 hover:bg-white/15'
                  }`}
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    solidHeader
                      ? 'border-[#1d4ed8] text-[#1d4ed8] hover:bg-[#1d4ed8] hover:text-white'
                      : 'border-white/40 text-white hover:bg-white hover:text-[#0f1f4b]'
                  }`}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className={`rounded-lg p-2 lg:hidden ${
              solidHeader ? 'text-[#0f1f4b] hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="animate-fade-in fixed inset-0 bg-[#0f1f4b]/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="animate-drawer-in fixed bottom-0 right-0 top-0 flex w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <Link to="/">
                <BrandLogo variant="dark" compact />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <nav className="space-y-1">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Destinations', to: '/destinations' },
                  { label: 'Flights', to: '/flights' },
                  { label: 'Visa Assistance', to: '/visa' },
                  { label: 'Luxury Cruises', to: '/cruise' },
                  { label: 'Hotels & Resorts', to: '/hotels' },
                  { label: 'About Us', to: '/about-us' },
                  { label: 'Contact Us', to: '/contact-us' },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      pathname === item.to
                        ? 'bg-[#f4f7fc] font-semibold text-[#1d4ed8]'
                        : 'text-[#182226] hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-6 border-t border-gray-100 pt-5">
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="mb-3 flex items-center gap-2 rounded-xl bg-[#f4f7fc] px-3.5 py-2.5 text-sm font-semibold text-[#1d4ed8]"
                >
                  <Phone className="h-4 w-4 text-[#ff6b4a]" />
                  {SITE_CONTACT.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openInquiry({
                      title: 'Plan Your Custom Trip',
                      subtitle: 'Share your travel preferences and get a custom quote.',
                      category: 'Trip',
                    });
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff6b4a] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#e85535]"
                >
                  <Sparkles className="h-4 w-4" />
                  Plan a Trip
                </button>
              </div>
            </div>

            <div className="border-t border-gray-100 p-5">
              {user ? (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#182226]">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={signOut}
                    className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/login"
                    className="rounded-xl border border-[#1d4ed8] py-2.5 text-center text-xs font-bold text-[#1d4ed8]"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="rounded-xl bg-[#1d4ed8] py-2.5 text-center text-xs font-bold text-white"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
