import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
          <a href="/" className="group inline-flex items-center gap-2">
            <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full">
              <span className="text-xl font-bold text-white">₹</span>
            </div>
            <span className="font-serif text-[20px] leading-none tracking-tight text-gray-900">KharchaTrack</span>
            <small className="hidden text-xs text-gray-500 sm:inline">Expense Tracker</small>
          </a>
          <Link href="/auth" className="rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
            Sign In
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto grid w-full max-w-5xl gap-12 px-6 pb-20 pt-16 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:pt-24">
        <div>
          <p className="mb-5 text-sm font-medium text-blue-600">KharchaTrack Expense Tracker</p>
          <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Track your expenses automatically from Gmail emails
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            Connect your Gmail account and let our AI automatically identify and categorize your transactions. Get detailed reports, spending insights, and save hours each month on expense tracking.
          </p>
          <div className="mt-9">
            <Link
              href="/auth"
              className="inline-flex h-11 items-center rounded-full bg-blue-600 px-5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Get Started
            </Link>
            <p className="mt-3 text-xs text-gray-500">
              No credit card required · Free for personal use
            </p>
          </div>
        </div>

        {/* Illustration/Visual */}
        <a href="/auth" className="hidden self-end rounded-2xl border border-gray-200 bg-white p-6 shadow-lg md:block">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-500">Recent Transactions</span>
              <span className="font-mono text-xs text-gray-400">5</span>
            </div>
            <div className="space-y-3">
              <div className="border-b border-gray-100 pb-2 last:border-b-0">
                <p className="text-sm font-medium text-gray-900">Starbucks</p>
                <p className="text-xs text-gray-500">Coffee & Desserts</p>
              </div>
              <div className="border-b border-gray-100 pb-2 last:border-b-0">
                <p className="text-sm font-medium text-gray-900">Zomato</p>
                <p className="text-xs text-gray-500">Dinner</p>
              </div>
              <div className="border-b border-gray-100 pb-2 last:border-b-0">
                <p className="text-sm font-medium text-gray-900">Amazon</p>
                <p className="text-xs text-gray-500">Electronics</p>
              </div>
            </div>
          </div>
        </a>
      </section>

      {/* How It Works Section */}
      <section className="border-y border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="font-serif text-3xl text-gray-900">From email to report in three steps</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            <li className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <span className="grid size-7 place-items-center rounded-full bg-blue-600 font-mono text-xs text-white">1</span>
              <h3 className="mt-5 text-base font-semibold text-gray-900">Connect Gmail</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Securely connect your Gmail account to automatically import transactional emails.
              </p>
            </li>
            <li className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <span className="grid size-7 place-items-center rounded-full bg-blue-600 font-mono text-xs text-white">2</span>
              <h3 className="mt-5 text-base font-semibold text-gray-900">Auto Categorize</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Our AI identifies expenses and categorizes them automatically, saving you time.
              </p>
            </li>
            <li className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <span className="grid size-7 place-items-center rounded-full bg-blue-600 font-mono text-xs text-white">3</span>
              <h3 className="mt-5 text-base font-semibold text-gray-900">Track & Report</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                View your spending with detailed dashboards and export reports for tax purposes.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="font-serif text-3xl text-gray-900">Powerful features for your finances</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5">
            <span className="text-lg font-semibold text-gray-900">Magic Link Auth</span>
            <span className="mt-1 text-sm text-gray-500">Secure passwordless login</span>
            <span className="mt-6 font-mono text-sm text-gray-400">🔐 Email verified</span>
          </div>
          <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5">
            <span className="text-lg font-semibold text-gray-900">Auto Import</span>
            <span className="mt-1 text-sm text-gray-500">From Gmail emails</span>
            <span className="mt-6 font-mono text-sm text-gray-400">📧 Real-time</span>
          </div>
          <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5">
            <span className="text-lg font-semibold text-gray-900">AI Categorization</span>
            <span className="mt-1 text-sm text-gray-500">Smart expense types</span>
            <span className="mt-6 font-mono text-sm text-gray-400">🤖 Automatic</span>
          </div>
          <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5">
            <span className="text-lg font-semibold text-gray-900">Export Reports</span>
            <span className="mt-1 text-sm text-gray-500">CSV & PDF formats</span>
            <span className="mt-6 font-mono text-sm text-gray-400">📊 Monthly</span>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="font-serif text-3xl text-gray-900">Why KharchaTrack?</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <div className="border-t-4 border-blue-600 pt-5">
            <h3 className="text-base font-semibold text-gray-900">Privacy First</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Your email data stays private. We only read transactional emails from your own account.
            </p>
          </div>
          <div className="border-t-4 border-emerald-500 pt-5">
            <h3 className="text-base font-semibold text-gray-900">Easy Setup</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Connect in minutes - no complex configurations or hardware required.
            </p>
          </div>
          <div className="border-t-4 border-purple-500 pt-5">
            <h3 className="text-base font-semibold text-gray-900">Open Source</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              View our code on GitHub and contribute to the project.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-6 px-6 py-16">
          <h2 className="font-serif text-3xl">Ready to start tracking?</h2>
          <Link
            href="/auth"
            className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-blue-600 hover:bg-gray-100 transition-colors"
          >
            Sign in to the platform
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-gray-500">
          <span>
            © {new Date().getFullYear()} KharchaTrack. All rights reserved.
          </span>
          <div className="flex space-x-4">
            <Link href="/privacy" className="hover:text-gray-700">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-700">Terms</Link>
            <Link href="mailto:support@kharchatrack.com" className="hover:text-gray-700">Contact</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}