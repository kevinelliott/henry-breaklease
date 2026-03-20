import Link from "next/link";

export default function PricingPage() {
  return (
    <main className="min-h-screen max-w-5xl mx-auto px-6 py-12">
      <Link href="/" className="text-gray-500 hover:text-gray-300 mb-8 inline-block">
        ← Back
      </Link>

      <h1 className="text-3xl font-bold mb-2 text-center">Simple Pricing</h1>
      <p className="text-gray-400 text-center mb-12">
        Know your rights. Get your letter. Save thousands.
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {/* Free tier */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <div className="text-sm text-gray-500 mb-2">FREE</div>
          <div className="text-3xl font-bold mb-4">$0</div>
          <ul className="space-y-3 text-gray-400 mb-8">
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>50-state exposure calculator</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Landlord mitigation duty check</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Rights breakdown per state</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Best/worst/likely cost estimate</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-600 mt-0.5">✗</span>
              <span className="text-gray-600">Termination letter</span>
            </li>
          </ul>
          <Link
            href="/"
            className="block text-center py-3 border border-gray-700 text-gray-300 rounded-lg hover:border-gray-500 transition"
          >
            Use Calculator
          </Link>
        </div>

        {/* Single letter */}
        <div className="bg-gray-900/50 border-2 border-red-600 rounded-xl p-6 relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            MOST POPULAR
          </div>
          <div className="text-sm text-red-400 mb-2">SINGLE LETTER</div>
          <div className="text-3xl font-bold mb-1">$9.99</div>
          <div className="text-sm text-gray-500 mb-4">one-time</div>
          <ul className="space-y-3 text-gray-400 mb-8">
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Everything in Free</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Professional termination letter</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>State-specific statute citations</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Mitigation duty clause</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Certified mail instructions</span>
            </li>
          </ul>
          <Link
            href="/letter"
            className="block text-center py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition"
          >
            Get My Letter
          </Link>
          <p className="text-xs text-gray-500 text-center mt-3">
            Lawyers charge $300-500 for the same thing
          </p>
        </div>

        {/* Bundle */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <div className="text-sm text-gray-500 mb-2">COMPLETE KIT</div>
          <div className="text-3xl font-bold mb-1">$24.99</div>
          <div className="text-sm text-gray-500 mb-4">one-time</div>
          <ul className="space-y-3 text-gray-400 mb-8">
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Everything in Single Letter</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Follow-up demand letter</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Security deposit demand</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Landlord response tracker</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-0.5">✓</span>
              <span>Move-out checklist template</span>
            </li>
          </ul>
          <button
            className="block w-full text-center py-3 border border-gray-700 text-gray-300 rounded-lg hover:border-gray-500 transition"
          >
            Coming Soon
          </button>
        </div>
      </div>

      {/* Comparison */}
      <div className="mt-16 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">vs. The Alternatives</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-gray-800">
            <span className="text-gray-400">Tenant rights lawyer</span>
            <span className="text-red-400 font-semibold">$300-500 per letter</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-800">
            <span className="text-gray-400">LegalZoom template</span>
            <span className="text-yellow-400 font-semibold">$39-99 (generic, no state law)</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-800">
            <span className="text-gray-400">Google &quot;lease break letter template&quot;</span>
            <span className="text-yellow-400 font-semibold">Free (no statute citations, risky)</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-800">
            <span className="text-white font-semibold">BreakLease</span>
            <span className="text-green-400 font-semibold">$9.99 (state-specific, certified-mail ready)</span>
          </div>
        </div>
      </div>

      <footer className="mt-20 border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        <p>BreakLease is not a law firm. Information is for educational purposes only.</p>
      </footer>
    </main>
  );
}
