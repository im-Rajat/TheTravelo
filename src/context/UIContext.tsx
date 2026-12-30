import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { INITIAL_TESTIMONIALS, type Testimonial } from '../data/travelData';

export interface InquiryPayload {
  title: string;
  subtitle?: string;
  category: 'Trip' | 'Flight' | 'Hotel' | 'Cruise' | 'Visa';
  defaultItem?: string;
  priceLabel?: string;
}

export interface UserProfile {
  name: string;
  email: string;
}

interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'info';
}

interface UIContextValue {
  inquiry: InquiryPayload | null;
  openInquiry: (payload: InquiryPayload) => void;
  closeInquiry: () => void;
  feedbackOpen: boolean;
  openFeedback: () => void;
  closeFeedback: () => void;
  botOpen: boolean;
  openBot: () => void;
  closeBot: () => void;
  toggleBot: () => void;
  testimonials: Testimonial[];
  addTestimonial: (t: Omit<Testimonial, 'id' | 'date'>) => void;
  user: UserProfile | null;
  signIn: (profile: UserProfile) => void;
  signOut: () => void;
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'success' | 'info') => void;
}

const UIContext = createContext<UIContextValue | undefined>(undefined);

const STORAGE_USER_KEY = 'travelo_demo_user';
const STORAGE_REVIEWS_KEY = 'travelo_demo_reviews';

export function UIProvider({ children }: { children: ReactNode }) {
  const [inquiry, setInquiry] = useState<InquiryPayload | null>(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [botOpen, setBotOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REVIEWS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Testimonial[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_TESTIMONIALS;
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USER_KEY);
      return saved ? (JSON.parse(saved) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInquiry(null);
        setFeedbackOpen(false);
        setBotOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const addTestimonial = (item: Omit<Testimonial, 'id' | 'date'>) => {
    const next: Testimonial[] = [
      {
        ...item,
        id: `t-${Date.now()}`,
        date: 'Verified Guest',
      },
      ...testimonials,
    ];
    setTestimonials(next);
    try {
      localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    showToast('Thank you! Your review has been published.');
  };

  const signIn = (profile: UserProfile) => {
    setUser(profile);
    try {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
    showToast(`Welcome back, ${profile.name.split(' ')[0]}!`);
  };

  const signOut = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_USER_KEY);
    } catch {
      // ignore storage errors
    }
    showToast('You have been signed out.', 'info');
  };

  return (
    <UIContext.Provider
      value={{
        inquiry,
        openInquiry: setInquiry,
        closeInquiry: () => setInquiry(null),
        feedbackOpen,
        openFeedback: () => setFeedbackOpen(true),
        closeFeedback: () => setFeedbackOpen(false),
        botOpen,
        openBot: () => setBotOpen(true),
        closeBot: () => setBotOpen(false),
        toggleBot: () => setBotOpen((prev) => !prev),
        testimonials,
        addTestimonial,
        user,
        signIn,
        signOut,
        toasts,
        showToast,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used inside UIProvider');
  return ctx;
}
