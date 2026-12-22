'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { getBrowserClient } from '@/lib/supabase-client';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();
  const pathname = usePathname();

  // Get the singleton supabase client - no need for useMemo or ref since getBrowserClient()
  // already implements singleton pattern at module level
  const supabase = getBrowserClient();

  // Check if user is already authenticated and redirect to dashboard
  useEffect(() => {
    let isMounted = true;

    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (isMounted && session?.user && pathname === '/auth') {
        router.replace('/dashboard');
      }
    };

    checkAuth();

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, pathname]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return; // Prevent double clicks

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: window.location.origin + '/auth',
        },
      });

      if (error) {
        // Handle specific Supabase error codes
        if (error.code === 'over_email_send_rate_limit') {
          setError('Too many login attempts. Please wait a few minutes before trying again, or use a different email address.');
        } else {
          setError(error.message);
        }
      } else {
        setMessage('Check your email for a magic link to continue!');
      }
    } catch (err: unknown) {
      // Handle network errors (like 429 rate limit)
      const errorMessage = err instanceof Error ? err.message : 'Network error. Please try again later.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Listen for auth state changes
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session?.user && pathname === '/auth') {
        router.replace('/dashboard');
      }
    });

    return () => {
      subscription.unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, pathname]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full mb-4 shadow-lg">
              <span className="text-2xl font-bold text-white">₹</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">KharchaTrack</h1>
            <p className="text-gray-600">Login to your expense tracker</p>
          </div>

          {/* Message/Error Alerts */}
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

          {/* Sign-in Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your email"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-8 text-lg font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending magic link...' : 'Sign In'}
            </button>
          </form>

          {/* Toggle Link */}
          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm text-blue-600 hover:text-blue-700 underline hover:no-underline transition-colors"
            >
              {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </button>
          </div>

          {/* Divider */}
          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm text-gray-500">
              <span className="bg-white px-3">Or continue with</span>
            </div>
          </div>

          {/* Google Sign-in Button */}
          <button
            onClick={() => {
              // Google sign-in would go here
              console.log('Google sign-in clicked');
            }}
            className="mt-6 w-full flex items-center justify-center py-3 px-4 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.24H12v4.28h5.92c-.26 1.37-1.04 2.53-2.05 3.31v2.77h3.37c1.57-1.45 2.6-3.31 2.6-5.42z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-1.28 6.94-3.41-2.18-.79-4.18-2.27-5.56-3.91-1.57 1.5-3.62 2.49-5.76 2.56-2.14.08-4.15-.92-5.34-2.54-1.26 2.17-1.26 4.57-.26 6.31h5.92z"
              />
              <path
                fill="#FBBC05"
                d="M5.56 14.81c-.23-.67-.34-1.38-.34-2.12s.11-1.45.34-2.12V8.07H2.18C1.43 9.77 1 11.51 1 13.47c0 2.19.83 4.29 2.35 5.92h5.92z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.64 0 3.11.58 4.3 1.56 1.24-.47 2.62-.72 3.98-.72.14 0 .28.01.42.02C16.75 7.13 14.95 8.34 12 9.14V5.38z"
              />
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    </main>
  );
}