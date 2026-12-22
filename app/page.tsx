import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          {/* Logo/Icon */}
          <div className="mb-12 flex justify-center">
            <div className="relative">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full mb-4 shadow-lg">
                <span className="text-3xl font-bold text-white">₹</span>
              </div>
              {/* Floating indicator badge */}
              <div className="absolute -top-2 -right-2 bg-emerald-500 w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                <span className="text-sm font-bold text-white">✓</span>
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-none">
            KharchaTrack
          </h1>

          <p className="text-xl text-gray-600 mb-10 max-w-sm mx-auto">
            Track your expenses automatically from Gmail emails
          </p>

          {/* Primary CTA */}
          <Link
            href="/auth"
            className="inline-flex items-center justify-center w-full py-4 px-8 text-lg font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Login / Sign Up
          </Link>

          {/* Trust indicators */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex justify-center items-center space-x-6 text-sm text-gray-500">
              <span className="flex items-center">
                <span className="w-2 h-2 bg-emerald-500 rounded-full mr-1.5"></span>
                Secure & Private
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-emerald-500 rounded-full mr-1.5"></span>
                Auto Sync
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm">
        <div className="mb-2">© 2024 KharchaTrack. All rights reserved.</div>
        <div className="flex justify-center space-x-6">
          <Link href="/privacy" className="hover:text-gray-700 transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-gray-700 transition-colors">Terms</Link>
          <Link href="mailto:support@kharchatrack.com" className="hover:text-gray-700 transition-colors">Contact</Link>
        </div>
      </footer>
    </main>
  );
}