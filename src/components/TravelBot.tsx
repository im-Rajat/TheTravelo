import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Bot,
  X,
  Send,
  ArrowLeft,
  Phone,
  Mail,
  MessageCircle,
  Plane,
  Package,
  MapPin,
  Search,
} from 'lucide-react';
import {
  DESTINATIONS,
  FLIGHT_DEALS,
  SITE_CONTACT,
  formatINR,
  type FlightDeal,
  type Destination,
} from '../data/travelData';
import { useUI } from '../context/UIContext';

type RegionScope = 'Domestic' | 'International';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text?: string;
  kind?: 'main-menu' | 'sub-menu' | 'packages' | 'flight-query' | 'flight-results' | 'contact';
  region?: RegionScope;
  flights?: FlightDeal[];
  destinations?: Destination[];
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text: '👋 Hello! Welcome to THE TRAVELO. I’m your travel assistant — how can I help you today?',
  kind: 'main-menu',
};

export function TravelBot() {
  const { botOpen, toggleBot, closeBot } = useUI();
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [cabin, setCabin] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (botOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, botOpen]);

  const pushMessages = (...items: ChatMessage[]) => {
    setMessages((prev) => [...prev, ...items]);
  };

  const resetToMainMenu = () => {
    pushMessages({
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text: 'Choose an option below:',
      kind: 'main-menu',
    });
  };

  const handleSelectRegion = (region: RegionScope) => {
    pushMessages(
      { id: `usr-${Date.now()}`, sender: 'user', text: region },
      {
        id: `bot-${Date.now() + 1}`,
        sender: 'bot',
        text: `Great! What are you looking for under ${region}?`,
        kind: 'sub-menu',
        region,
      }
    );
  };

  const handleSelectContact = () => {
    pushMessages(
      { id: `usr-${Date.now()}`, sender: 'user', text: 'Contact' },
      {
        id: `bot-${Date.now() + 1}`,
        sender: 'bot',
        text: 'You can reach THE TRAVELO concierge team directly here:',
        kind: 'contact',
      }
    );
  };

  const handleSelectPackage = (region: RegionScope) => {
    const list = DESTINATIONS.filter((d) => d.region === region).slice(0, 5);
    pushMessages(
      { id: `usr-${Date.now()}`, sender: 'user', text: `${region} Package` },
      {
        id: `bot-${Date.now() + 1}`,
        sender: 'bot',
        text: `Here are popular ${region.toLowerCase()} packages (approx. starting price per pax):`,
        kind: 'packages',
        region,
        destinations: list,
      }
    );
  };

  const handleSelectFlight = (region: RegionScope) => {
    setFromCity('');
    setToCity('');
    setCabin('');
    pushMessages(
      { id: `usr-${Date.now()}`, sender: 'user', text: `${region} Flight` },
      {
        id: `bot-${Date.now() + 1}`,
        sender: 'bot',
        text: `Enter your ${region.toLowerCase()} route below to see approx. starting fares per pax:`,
        kind: 'flight-query',
        region,
      }
    );
  };

  const handleFlightLookup = (e: FormEvent, region: RegionScope) => {
    e.preventDefault();
    const f = fromCity.trim().toLowerCase();
    const t = toCity.trim().toLowerCase();

    const matches = FLIGHT_DEALS.filter((fl) => {
      if (fl.category !== region) return false;
      const matchFrom =
        !f || fl.fromCity.toLowerCase().includes(f) || fl.fromCode.toLowerCase().includes(f);
      const matchTo =
        !t || fl.toCity.toLowerCase().includes(t) || fl.toCode.toLowerCase().includes(t);
      const matchCabin = !cabin || fl.cabinClass === cabin;
      return matchFrom && matchTo && matchCabin;
    });

    const routeLabel =
      fromCity || toCity
        ? `${fromCity || 'Any'} → ${toCity || 'Any'}${cabin ? ` (${cabin})` : ''}`
        : `All ${region} Flights`;

    pushMessages(
      { id: `usr-${Date.now()}`, sender: 'user', text: routeLabel },
      {
        id: `bot-${Date.now() + 1}`,
        sender: 'bot',
        text:
          matches.length > 0
            ? `Approx. starting prices per pax for matching ${region.toLowerCase()} routes:`
            : `No sample ${region.toLowerCase()} route found for "${routeLabel}". Please contact our team for a quick quote!`,
        kind: matches.length > 0 ? 'flight-results' : 'contact',
        region,
        flights: matches,
      }
    );
  };

  const handleFreeText = (e: FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;
    setInput('');
    const q = raw.toLowerCase();

    if (q.includes('contact') || q.includes('call') || q.includes('phone') || q.includes('whatsapp')) {
      pushMessages(
        { id: `usr-${Date.now()}`, sender: 'user', text: raw },
        {
          id: `bot-${Date.now() + 1}`,
          sender: 'bot',
          text: 'Here are THE TRAVELO contact details:',
          kind: 'contact',
        }
      );
      return;
    }

    if (q.includes('domestic') && q.includes('flight')) {
      pushMessages(
        { id: `usr-${Date.now()}`, sender: 'user', text: raw },
        {
          id: `bot-${Date.now() + 1}`,
          sender: 'bot',
          text: 'Enter your domestic route below to check approx. starting fares per pax:',
          kind: 'flight-query',
          region: 'Domestic',
        }
      );
      return;
    }

    if (q.includes('international') && q.includes('flight')) {
      pushMessages(
        { id: `usr-${Date.now()}`, sender: 'user', text: raw },
        {
          id: `bot-${Date.now() + 1}`,
          sender: 'bot',
          text: 'Enter your international route below to check approx. starting fares per pax:',
          kind: 'flight-query',
          region: 'International',
        }
      );
      return;
    }

    if (q.includes('domestic')) {
      handleSelectRegion('Domestic');
      return;
    }

    if (q.includes('international')) {
      handleSelectRegion('International');
      return;
    }

    // Check matching flight cities
    const flightMatches = FLIGHT_DEALS.filter(
      (fl) =>
        fl.fromCity.toLowerCase().includes(q) ||
        fl.toCity.toLowerCase().includes(q) ||
        fl.fromCode.toLowerCase() === q ||
        fl.toCode.toLowerCase() === q
    );

    if (flightMatches.length > 0) {
      pushMessages(
        { id: `usr-${Date.now()}`, sender: 'user', text: raw },
        {
          id: `bot-${Date.now() + 1}`,
          sender: 'bot',
          text: `Here are approx. flight fares per pax matching "${raw}":`,
          kind: 'flight-results',
          flights: flightMatches,
        }
      );
      return;
    }

    const destMatches = DESTINATIONS.filter(
      (d) => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q)
    );

    if (destMatches.length > 0) {
      pushMessages(
        { id: `usr-${Date.now()}`, sender: 'user', text: raw },
        {
          id: `bot-${Date.now() + 1}`,
          sender: 'bot',
          text: `Here are packages matching "${raw}" (approx. per pax):`,
          kind: 'packages',
          destinations: destMatches,
        }
      );
      return;
    }

    pushMessages(
      { id: `usr-${Date.now()}`, sender: 'user', text: raw },
      {
        id: `bot-${Date.now() + 1}`,
        sender: 'bot',
        text: 'Please choose one of our 3 options below so I can help you faster:',
        kind: 'main-menu',
      }
    );
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Chat Popup Window */}
      {botOpen && (
        <div className="animate-modal-in flex h-[500px] max-h-[75vh] w-[350px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-2xl">
          {/* Header */}
          <div className="bg-teal-deep flex items-center justify-between px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <Bot className="h-5 w-5 text-[#f4a261]" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#0f4c5c] bg-emerald-400" />
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">THE TRAVELO Assistant</p>
                <p className="text-[11px] text-white/75">Online · Replies instantly</p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeBot}
              aria-label="Close assistant"
              className="rounded-full p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#faf7f2] p-4 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                {msg.text && (
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'rounded-br-sm bg-[#0f4c5c] text-white'
                        : 'rounded-bl-sm border border-gray-200/70 bg-white text-[#182226]'
                    }`}
                  >
                    {msg.text}
                  </div>
                )}

                {/* EXACT 3 Main Options */}
                {msg.kind === 'main-menu' && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectRegion('Domestic')}
                      className="rounded-full border border-[#0f4c5c]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f4c5c] shadow-xs transition hover:border-[#e07a5f] hover:bg-[#e07a5f] hover:text-white"
                    >
                      Domestic
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectRegion('International')}
                      className="rounded-full border border-[#0f4c5c]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f4c5c] shadow-xs transition hover:border-[#e07a5f] hover:bg-[#e07a5f] hover:text-white"
                    >
                      International
                    </button>
                    <button
                      type="button"
                      onClick={handleSelectContact}
                      className="rounded-full border border-[#0f4c5c]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f4c5c] shadow-xs transition hover:border-[#e07a5f] hover:bg-[#e07a5f] hover:text-white"
                    >
                      Contact
                    </button>
                  </div>
                )}

                {/* EXACT 2 Sub-options: Package / Flight */}
                {msg.kind === 'sub-menu' && msg.region && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectPackage(msg.region!)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#0f4c5c]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f4c5c] shadow-xs transition hover:border-[#e07a5f] hover:bg-[#e07a5f] hover:text-white"
                    >
                      <Package className="h-3.5 w-3.5" />
                      Package
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectFlight(msg.region!)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#0f4c5c]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f4c5c] shadow-xs transition hover:border-[#e07a5f] hover:bg-[#e07a5f] hover:text-white"
                    >
                      <Plane className="h-3.5 w-3.5" />
                      Flight
                    </button>
                    <button
                      type="button"
                      onClick={resetToMainMenu}
                      className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-transparent px-3 py-1.5 text-[11px] font-medium text-gray-500 transition hover:bg-white hover:text-[#0a2e38]"
                    >
                      <ArrowLeft className="h-3 w-3" />
                      Back
                    </button>
                  </div>
                )}

                {/* Inline Flight Query Form inside Bot */}
                {msg.kind === 'flight-query' && msg.region && (
                  <form
                    onSubmit={(e) => handleFlightLookup(e, msg.region!)}
                    className="mt-2 w-full space-y-2 rounded-2xl border border-gray-200/80 bg-white p-3 shadow-xs"
                  >
                    <input
                      type="text"
                      value={fromCity}
                      onChange={(e) => setFromCity(e.target.value)}
                      placeholder={
                        msg.region === 'Domestic' ? 'From (e.g. Delhi)' : 'From (e.g. New Delhi)'
                      }
                      className="w-full rounded-xl border border-gray-200 bg-[#faf7f2] px-3 py-2 text-xs focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="text"
                      value={toCity}
                      onChange={(e) => setToCity(e.target.value)}
                      placeholder={
                        msg.region === 'Domestic' ? 'To (e.g. Goa, Srinagar)' : 'To (e.g. Dubai, Bali)'
                      }
                      className="w-full rounded-xl border border-gray-200 bg-[#faf7f2] px-3 py-2 text-xs focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
                    />
                    <select
                      value={cabin}
                      onChange={(e) => setCabin(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-[#faf7f2] px-3 py-2 text-xs focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
                    >
                      <option value="">Any Class</option>
                      <option value="Economy">Economy</option>
                      <option value="Business">Business</option>
                    </select>
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#e07a5f] py-2 text-xs font-bold text-white transition hover:bg-[#c96449]"
                      >
                        <Search className="h-3.5 w-3.5" />
                        Check Approx. Fare
                      </button>
                      <button
                        type="button"
                        onClick={resetToMainMenu}
                        className="rounded-xl border border-gray-200 px-3 py-2 text-[11px] font-medium text-gray-600 hover:bg-gray-50"
                      >
                        Menu
                      </button>
                    </div>
                  </form>
                )}

                {/* Flight Results (approx price per pax, NO book button) */}
                {msg.kind === 'flight-results' && msg.flights && (
                  <div className="mt-2 w-full space-y-2">
                    {msg.flights.map((fl) => (
                      <div
                        key={fl.id}
                        className="flex items-center justify-between gap-2 rounded-2xl border border-gray-200/80 bg-white px-3.5 py-2.5 shadow-xs"
                      >
                        <div>
                          <p className="text-xs font-bold text-[#0a2e38]">
                            {fl.fromCode} → {fl.toCode}
                          </p>
                          <p className="text-[11px] text-gray-500">
                            {fl.airline} · {fl.cabinClass} · {fl.stops}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-extrabold text-[#0f4c5c]">
                            {formatINR(fl.price)}
                          </p>
                          <p className="text-[10px] font-semibold text-[#e07a5f]">approx / pax</p>
                        </div>
                      </div>
                    ))}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Link
                        to="/flights"
                        onClick={closeBot}
                        className="rounded-full bg-[#0f4c5c] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#0a3642]"
                      >
                        View All Routes
                      </Link>
                      <button
                        type="button"
                        onClick={handleSelectContact}
                        className="rounded-full border border-[#e07a5f] bg-white px-3 py-1.5 text-[11px] font-bold text-[#e07a5f] hover:bg-[#e07a5f] hover:text-white"
                      >
                        Contact Us
                      </button>
                      <button
                        type="button"
                        onClick={resetToMainMenu}
                        className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-medium text-gray-600"
                      >
                        Main Menu
                      </button>
                    </div>
                  </div>
                )}

                {/* Package Results */}
                {msg.kind === 'packages' && msg.destinations && (
                  <div className="mt-2 w-full space-y-2">
                    {msg.destinations.map((dest) => (
                      <Link
                        key={dest.id}
                        to={`/destinations/${dest.slug}`}
                        onClick={closeBot}
                        className="flex items-center justify-between gap-2 rounded-2xl border border-gray-200/80 bg-white px-3.5 py-2.5 shadow-xs transition hover:border-[#e07a5f]"
                      >
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#e07a5f]" />
                          <div>
                            <p className="text-xs font-bold text-[#0a2e38]">{dest.name}</p>
                            <p className="text-[11px] text-gray-500">{dest.idealDuration}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-extrabold text-[#0f4c5c]">
                            {formatINR(dest.startingPrice)}
                          </p>
                          <p className="text-[10px] font-semibold text-[#e07a5f]">approx / pax</p>
                        </div>
                      </Link>
                    ))}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Link
                        to="/destinations"
                        onClick={closeBot}
                        className="rounded-full bg-[#0f4c5c] px-3 py-1.5 text-[11px] font-bold text-white"
                      >
                        View All Packages
                      </Link>
                      <button
                        type="button"
                        onClick={resetToMainMenu}
                        className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-medium text-gray-600"
                      >
                        Main Menu
                      </button>
                    </div>
                  </div>
                )}

                {/* Contact Card */}
                {msg.kind === 'contact' && (
                  <div className="mt-2 w-full space-y-2 rounded-2xl border border-gray-200/80 bg-white p-3 shadow-xs">
                    <a
                      href={SITE_CONTACT.phoneHref}
                      className="flex items-center gap-2 rounded-xl bg-[#faf7f2] px-3 py-2 font-semibold text-[#0a2e38] hover:bg-[#f1e9dd]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#0f4c5c]" />
                      {SITE_CONTACT.phoneDisplay}
                    </a>
                    <a
                      href={SITE_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                      Chat on WhatsApp
                    </a>
                    <a
                      href={`mailto:${SITE_CONTACT.email}`}
                      className="flex items-center gap-2 rounded-xl bg-[#faf7f2] px-3 py-2 font-semibold text-[#0a2e38] hover:bg-[#f1e9dd]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#e07a5f]" />
                      {SITE_CONTACT.email}
                    </a>
                    <div className="flex items-center gap-2 pt-1">
                      <Link
                        to="/contact-us"
                        onClick={closeBot}
                        className="flex-1 rounded-xl bg-[#0f4c5c] py-2 text-center text-[11px] font-bold text-white"
                      >
                        Open Contact Page
                      </Link>
                      <button
                        type="button"
                        onClick={resetToMainMenu}
                        className="rounded-xl border border-gray-200 px-3 py-2 text-[11px] font-medium text-gray-600"
                      >
                        Menu
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleFreeText}
            className="flex items-center gap-2 border-t border-gray-100 bg-white p-3"
          >
            <input
              id="travelo-bot-input"
              name="travelo-bot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="min-w-0 flex-1 rounded-full border border-gray-200 bg-[#faf7f2] px-4 py-2 text-xs focus:border-[#0f4c5c] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0f4c5c] text-white transition hover:bg-[#e07a5f]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Bot Trigger Button */}
      <button
        type="button"
        onClick={toggleBot}
        aria-label={botOpen ? 'Close travel assistant' : 'Open travel assistant'}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#0f4c5c] text-white shadow-2xl ring-4 ring-white/80 transition duration-200 hover:scale-105 hover:bg-[#0a3642]"
      >
        {botOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <>
            <Bot className="h-7 w-7 text-[#f4a261] transition group-hover:scale-110" />
            <span className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
          </>
        )}
      </button>
    </div>
  );
}
