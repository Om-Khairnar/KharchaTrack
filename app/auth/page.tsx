'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { getBrowserClient } from '@/lib/supabase-client';

export default function AuthPage() {
  const [supabase] = useState(() => getBrowserClient());
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();
  const hasRedirected = useRef(false);

  // Debug: Log component mount
  useEffect(() => {
    console.log('[AuthPage] Component mounted');
    console.log('[AuthPage] Supabase client:', !!supabase);
    console.log('[AuthPage] NEXT_PUBLIC_SUPABASE_URL:', !!process.env.NEXT_PUBLIC_SUPABASE_URL);

    if (!supabase || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
      console.error('[AuthPage] Missing required environment');
      return;
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('[AuthPage] Auth event:', event, 'User:', session?.user?.id);

      // Prevent double redirect
      if (event === 'SIGNED_IN' && session?.user && !hasRedirected.current) {
        hasRedirected.current = true;
        router.replace('/dashboard');
      }
    });

    return () => {
      console.log('[AuthPage] Cleaning up subscription');
      subscription.unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    console.log('[AuthPage] Submitting:', isSignUp ? 'signup' : 'signin', email);

    setLoading(true);
    setError('');
    setMessage('');

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name },
            emailRedirectTo: window.location.origin + '/auth'
          }
        });

        if (error) {
          console.error('[AuthPage] Signup error:', error);
          if (error.code === 'user_already_exists') {
            setError('Email already registered. Please sign in instead.');
            setIsSignUp(false);
          } else {
            setError(error.message);
          }
        } else if (data?.session) {
          console.log('[AuthPage] Signup successful, redirecting');
          hasRedirected.current = true;
          router.replace('/dashboard');
        } else {
          console.log('[AuthPage] Email confirmation required');
          setMessage('Account created! Check your email for a verification link.');
          setIsSignUp(false);
        }
      } else {
        console.log('[AuthPage] Attempting signin...');
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          console.error('[AuthPage] Signin error:', error);
          setError(error.message);
        } else {
          console.log('[AuthPage] Signin successful, redirecting');
          hasRedirected.current = true;
          router.replace('/dashboard');
        }
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      console.error('[AuthPage] Exception:', err);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full mb-4 shadow-lg">
              <span className="text-2xl font-bold text-white">₹</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">KharchaTrack</h1>
            <p className="text-gray-600">
              {isSignUp ? 'Create your account to get started' : 'Welcome back! Login to your account'}
            </p>
          </div>

          {message && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-4 rounded-lg mb-6 flex items-center">
              <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 10-8-8V4a5 5 0 001.79-1.079A8 8 0 0010 18zm-1-13a1 1 0 112 0v4.59l1.757 2.323a.5.5 0 01-.793.788L9 10.417V5a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {message}
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-6 flex items-center">
              <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 10-8-8V4a5 5 0 001.79-1.079A8 8 0 0010 18zm-1-13a1 1 0 112 0v4.59l1.757 2.323a.5.5 0 01-.793.788L9 10.417V5a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label htmlFor="name" className="sr-only">Name</label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your name"
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                type="password"
                autoComplete={isSignUp ? "new-password" : "current-password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={isSignUp ? "Create a password (min 6 characters)" : "Enter your password"}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-8 text-lg font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? (isSignUp ? 'Creating account...' : 'Signing in...') : (isSignUp ? 'Sign Up' : 'Sign In')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm text-blue-600 hover:text-blue-700 underline"
            >
              {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}