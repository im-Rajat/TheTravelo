import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { BrandLogo } from '../components/BrandLogo';

export function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const isSignup = mode === 'signup';
  const navigate = useNavigate();
  const { signIn } = useUI();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const displayName = isSignup && name.trim() ? name.trim() : email.split('@')[0] || 'Traveler';
    signIn({ name: displayName, email });
    navigate('/');
  };

  return (
    <div className="animate-page-in flex min-h-screen items-center justify-center bg-sand-soft px-4 pb-16 pt-28">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-2xl md:grid-cols-2">
        {/* Visual Panel */}
        <div className="bg-teal-deep relative hidden flex-col justify-between p-10 text-white md:flex">
          <Link to="/">
            <BrandLogo variant="light" />
          </Link>
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight">
              Your passport to seamless travel.
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-white/80">
              Track quotes, unlock exclusive member airfares, manage visas, and access 24/7
              concierge support in one place.
            </p>
          </div>
          <p className="text-[11px] text-white/60">
            Demo mode: accounts are stored locally in your browser.
          </p>
        </div>

        {/* Form Panel */}
        <div className="p-8 sm:p-10">
          <h1 className="font-display text-3xl font-bold text-[#0f1f4b]">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="mt-1.5 text-xs text-gray-500">
            {isSignup
              ? 'Join THE TRAVELO for member airfares and fast trip planning.'
              : 'Sign in to access your saved itineraries and quotes.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {isSignup && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-700">Full Name</label>
                <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-[#f4f7fc] px-3.5 py-2.5">
                  <User className="h-4 w-4 text-gray-400" />
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rohan Mehta"
                    className="w-full bg-transparent text-sm focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">Email</label>
              <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-[#f4f7fc] px-3.5 py-2.5">
                <Mail className="h-4 w-4 text-gray-400" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-transparent text-sm focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">Password</label>
              <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-[#f4f7fc] px-3.5 py-2.5">
                <Lock className="h-4 w-4 text-gray-400" />
                <input
                  required
                  minLength={6}
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#ff6b4a] py-3 text-sm font-bold text-white transition hover:bg-[#e85535]"
            >
              {isSignup ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-gray-600">
            {isSignup ? 'Already have an account?' : 'New to THE TRAVELO?'}{' '}
            <Link
              to={isSignup ? '/login' : '/signup'}
              className="font-bold text-[#1d4ed8] hover:text-[#ff6b4a]"
            >
              {isSignup ? 'Sign In' : 'Create Account'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
