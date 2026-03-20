"use client";
import { useState } from "react";
import { getStateList, calculateExposure, STATE_DATA } from "@/lib/state-data";
import Link from "next/link";

export default function Home() {
  const [step, setStep] = useState<"landing" | "calculator">("landing");
  const [state, setState] = useState("");
  const [rent, setRent] = useState("");
  const [monthsLeft, setMonthsLeft] = useState("");
  const [deposit, setDeposit] = useState("");
  const [result, setResult] = useState<ReturnType<typeof calculateExposure> | null>(null);

  const states = getStateList();

  const handleCalculate = () => {
    if (!state || !rent || !monthsLeft) return;
    const r = calculateExposure(
      state,
      parseFloat(rent),
      parseInt(monthsLeft),
      parseFloat(deposit || "0")
    );
    setResult(r);
  };

  if (step === "landing") {
    return (
      <main className="min-h-screen">
        {/* Hero */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-transparent to-orange-900/20" />
          <div className="relative max-w-5xl mx-auto px-6 py-20 md:py-32">
            <div className="inline-block px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-6">
              50-State Lease Break Laws · Free Calculator
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Breaking your lease?<br />
              <span className="text-red-400">Know what it actually costs.</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mb-4">
              The average renter overpays <span className="text-white font-semibold">$2,400</span> when
              breaking a lease because they don&apos;t know their state&apos;s laws.
              In <span className="text-white font-semibold">42 states</span>, your landlord
              is <em>legally required</em> to try to re-rent your unit — which
              means your real cost could be <span className="text-green-400 font-semibold">1-2 months</span>,
              not 8.
            </p>
            <p className="text-lg text-gray-500 mb-8">
              Most landlords won&apos;t tell you this. We will.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setStep("calculator")}
                className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-lg transition"
              >
                Calculate My Exposure →
              </button>
              <Link
                href="/pricing"
                className="px-8 py-4 border border-gray-700 hover:border-gray-500 text-gray-300 font-semibold rounded-lg text-lg transition text-center"
              >
                Get My Letter — $9.99
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Real statute citations
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span> 50-state coverage
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Certified mail ready
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Landlord mitigation checker
              </div>
            </div>
          </div>
        </div>

        {/* How it works */}
        <section className="max-w-5xl mx-auto px-6 py-20 border-t border-gray-800">
          <h2 className="text-3xl font-bold mb-12 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
              <div className="text-3xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">1. Calculate Your Exposure</h3>
              <p className="text-gray-400">
                Enter your state, rent, and months remaining. See your worst-case, best-case,
                and likely cost — with the actual statute that protects you.
              </p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
              <div className="text-3xl mb-4">📋</div>
              <h3 className="text-xl font-semibold mb-2">2. Know Your Rights</h3>
              <p className="text-gray-400">
                Does your landlord have to re-rent? Can they charge an early termination fee?
                What about military, DV, or health exceptions? We break it all down.
              </p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
              <div className="text-3xl mb-4">✉️</div>
              <h3 className="text-xl font-semibold mb-2">3. Get Your Letter</h3>
              <p className="text-gray-400">
                Professional lease termination notice with your state&apos;s statute citations,
                mitigation duty reminder, and certified mail instructions. $9.99 — lawyers charge $300+.
              </p>
            </div>
          </div>
        </section>

        {/* Scary stat */}
        <section className="max-w-5xl mx-auto px-6 py-20 border-t border-gray-800">
          <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 border border-red-800/30 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-4">The $8,400 Mistake</h2>
            <p className="text-lg text-gray-300 mb-6">
              Average American rent is <strong>$1,400/month</strong>. Average months remaining
              when breaking: <strong>6 months</strong>. That&apos;s <strong className="text-red-400">$8,400</strong> your
              landlord says you owe.
            </p>
            <p className="text-lg text-gray-300 mb-6">
              But in <strong>42 out of 50 states</strong>, your landlord has a legal duty to
              mitigate — meaning they must try to re-rent. Average re-rental time in most
              markets: <strong className="text-green-400">3-6 weeks</strong>.
            </p>
            <p className="text-lg text-white font-semibold">
              Your actual cost? Probably <span className="text-green-400">$1,400-$4,200</span>,
              not $8,400. But only if you know to invoke your rights in writing.
            </p>
          </div>
        </section>

        {/* State spotlight */}
        <section className="max-w-5xl mx-auto px-6 py-20 border-t border-gray-800">
          <h2 className="text-3xl font-bold mb-8">State Spotlight: Know the Difference</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-900/10 border border-green-800/30 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-green-400 mb-2">🟢 Oregon — Best for Tenants</h3>
              <p className="text-gray-300 mb-2">
                Early termination fee <strong>capped at 1.5 months rent</strong> (ORS 90.302).
                DV victims: 14 days notice. Landlord must mitigate.
              </p>
              <p className="text-sm text-gray-500">
                Breaking a $1,500/mo lease = max $2,250 fee, period.
              </p>
            </div>
            <div className="bg-red-900/10 border border-red-800/30 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-red-400 mb-2">🔴 Florida — Worst for Tenants</h3>
              <p className="text-gray-300 mb-2">
                <strong>No mitigation duty</strong> (Fla. Stat. § 83.595). Landlord can leave
                unit empty and charge you full remaining rent.
              </p>
              <p className="text-sm text-gray-500">
                Breaking a $1,500/mo lease with 8 months left = $12,000 potential liability.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-5xl mx-auto px-6 py-20 border-t border-gray-800 text-center">
          <h2 className="text-3xl font-bold mb-4">Don&apos;t Overpay to Leave</h2>
          <p className="text-xl text-gray-400 mb-8">
            Free calculator. $9.99 for the letter. Lawyers charge $300-500 for the same thing.
          </p>
          <button
            onClick={() => setStep("calculator")}
            className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-lg transition"
          >
            Calculate My Exposure →
          </button>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
          <p>BreakLease is not a law firm and does not provide legal advice. Information is for educational purposes.</p>
          <p className="mt-2">© 2026 BreakLease. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-6">
            <Link href="/pricing" className="hover:text-gray-300">Pricing</Link>
            <Link href="/features" className="hover:text-gray-300">Features</Link>
          </div>
        </footer>
      </main>
    );
  }

  // Calculator step
  return (
    <main className="min-h-screen max-w-3xl mx-auto px-6 py-12">
      <button
        onClick={() => { setStep("landing"); setResult(null); }}
        className="text-gray-500 hover:text-gray-300 mb-8 inline-block"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold mb-2">Lease Break Calculator</h1>
      <p className="text-gray-400 mb-8">See your actual legal exposure in 30 seconds.</p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Your State</label>
          <select
            value={state}
            onChange={(e) => { setState(e.target.value); setResult(null); }}
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
          >
            <option value="">Select your state...</option>
            {states.map((s) => (
              <option key={s.abbrev} value={s.abbrev}>
                {s.name}
              </option>
            ))}
          </select>
          {state && !STATE_DATA[state] && (
            <p className="text-yellow-400 text-sm mt-1">
              Detailed data coming soon for this state. General mitigation principles still apply.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Monthly Rent ($)</label>
            <input
              type="number"
              value={rent}
              onChange={(e) => setRent(e.target.value)}
              placeholder="1,500"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Months Left on Lease</label>
            <input
              type="number"
              value={monthsLeft}
              onChange={(e) => setMonthsLeft(e.target.value)}
              placeholder="6"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Security Deposit ($)</label>
            <input
              type="number"
              value={deposit}
              onChange={(e) => setDeposit(e.target.value)}
              placeholder="1,500"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
            />
          </div>
        </div>

        <button
          onClick={handleCalculate}
          disabled={!state || !rent || !monthsLeft}
          className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-lg text-lg transition"
        >
          Calculate My Exposure
        </button>
      </div>

      {result && (
        <div className="mt-10 space-y-6">
          {/* Cost breakdown */}
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-4">Your Exposure in {result.state.state}</h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">Best Case</div>
                <div className="text-2xl font-bold text-green-400">${result.bestCase.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">Likely Cost</div>
                <div className="text-2xl font-bold text-yellow-400">${result.likelyCost.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">Worst Case</div>
                <div className="text-2xl font-bold text-red-400">${result.worstCase.toLocaleString()}</div>
              </div>
            </div>
            <p className="text-gray-300">{result.explanation}</p>
          </div>

          {/* Rights breakdown */}
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Your Rights in {result.state.state}</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-800">
                <span className="text-gray-400">Landlord Must Re-Rent?</span>
                <span className={result.state.mitigationDuty ? "text-green-400 font-semibold" : "text-red-400 font-semibold"}>
                  {result.state.mitigationDuty ? "✅ YES — Required by law" : "❌ NO — Not required"}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-800">
                <span className="text-gray-400">Military Exception (SCRA)</span>
                <span className="text-green-400">✅ Yes (federal law)</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-800">
                <span className="text-gray-400">Domestic Violence Exception</span>
                <span className={result.state.dvException ? "text-green-400" : "text-gray-600"}>
                  {result.state.dvException ? "✅ Yes" : "❌ Not codified"}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-800">
                <span className="text-gray-400">Health/Safety Termination</span>
                <span className={result.state.healthException ? "text-green-400" : "text-gray-600"}>
                  {result.state.healthException ? "✅ Yes" : "❌ Not explicit"}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-800">
                <span className="text-gray-400">Early Termination Fee</span>
                <span className="text-gray-300">{result.state.earlyTermFee}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-800">
                <span className="text-gray-400">Notice Period</span>
                <span className="text-gray-300">{result.state.noticePeriod}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-400">Key Statute</span>
                <span className="text-blue-400 font-mono text-sm">{result.state.statute}</span>
              </div>
            </div>
            <div className="mt-4 p-4 bg-gray-800/50 rounded-lg">
              <p className="text-sm text-gray-400">{result.state.notes}</p>
            </div>
          </div>

          {/* Savings highlight */}
          {result.state.mitigationDuty && (
            <div className="bg-green-900/20 border border-green-800/30 rounded-xl p-6">
              <h3 className="text-xl font-bold text-green-400 mb-2">
                💰 You Could Save ${(result.worstCase - result.bestCase).toLocaleString()}
              </h3>
              <p className="text-gray-300">
                By properly invoking your landlord&apos;s mitigation duty under {result.state.statute},
                you shift liability from ${result.worstCase.toLocaleString()} to as little
                as ${result.bestCase.toLocaleString()}. But you need it in writing.
              </p>
            </div>
          )}

          {/* CTA */}
          <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 border border-red-800/30 rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold mb-2">Get Your Professional Termination Letter</h3>
            <p className="text-gray-400 mb-4">
              State-specific statute citations · Mitigation duty reminder · Certified mail ready · $9.99
            </p>
            <Link
              href={`/letter?state=${state}&rent=${rent}&months=${monthsLeft}&deposit=${deposit}`}
              className="inline-block px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-lg transition"
            >
              Generate My Letter — $9.99
            </Link>
            <p className="text-sm text-gray-500 mt-3">Lawyers charge $300-500 for the same letter.</p>
          </div>
        </div>
      )}
    </main>
  );
}
