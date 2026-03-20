import Link from "next/link";

export default function FeaturesPage() {
  return (
    <main className="min-h-screen max-w-5xl mx-auto px-6 py-12">
      <Link href="/" className="text-gray-500 hover:text-gray-300 mb-8 inline-block">
        ← Back
      </Link>

      <h1 className="text-3xl font-bold mb-2 text-center">Features</h1>
      <p className="text-gray-400 text-center mb-12">
        Everything you need to break your lease legally and minimize costs.
      </p>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <div className="text-3xl mb-4">🧮</div>
          <h3 className="text-xl font-semibold mb-2">50-State Exposure Calculator</h3>
          <p className="text-gray-400">
            Enter your state, rent, and months remaining. Get best-case, worst-case,
            and likely cost estimates based on your state&apos;s actual landlord-tenant laws.
            Not generic advice — real statute references.
          </p>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <div className="text-3xl mb-4">⚖️</div>
          <h3 className="text-xl font-semibold mb-2">Mitigation Duty Checker</h3>
          <p className="text-gray-400">
            Does your landlord have to try to re-rent? In 42 states, yes — but most
            landlords won&apos;t tell you. We flag your state&apos;s mitigation duty and cite
            the exact statute so you can invoke it.
          </p>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <div className="text-3xl mb-4">✉️</div>
          <h3 className="text-xl font-semibold mb-2">Professional Termination Letter</h3>
          <p className="text-gray-400">
            Not a generic template. Your letter includes your state&apos;s specific statute
            citations, mitigation duty language, your lease details, and certified mail
            instructions. Ready to print and send.
          </p>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <div className="text-3xl mb-4">🛡️</div>
          <h3 className="text-xl font-semibold mb-2">Exception Checker</h3>
          <p className="text-gray-400">
            Military (SCRA), domestic violence, uninhabitable conditions, health emergencies —
            many states have legal exceptions that let you break your lease penalty-free.
            We check all of them for your state.
          </p>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <div className="text-3xl mb-4">💰</div>
          <h3 className="text-xl font-semibold mb-2">Savings Calculator</h3>
          <p className="text-gray-400">
            See exactly how much you could save by properly invoking your rights.
            In mitigation states, the difference between knowing and not knowing
            can be thousands of dollars.
          </p>
        </div>

        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <div className="text-3xl mb-4">📮</div>
          <h3 className="text-xl font-semibold mb-2">Certified Mail Guide</h3>
          <p className="text-gray-400">
            Your letter needs to be legally deliverable. We include step-by-step
            certified mail instructions, tracking guidance, and tips for documenting
            your delivery for potential disputes.
          </p>
        </div>
      </div>

      <div className="mt-16 text-center">
        <Link
          href="/"
          className="inline-block px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-lg transition"
        >
          Try the Calculator — Free
        </Link>
      </div>

      <footer className="mt-20 border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        <p>BreakLease is not a law firm. Information is for educational purposes only.</p>
      </footer>
    </main>
  );
}
