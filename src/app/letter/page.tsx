"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getStateList, STATE_DATA } from "@/lib/state-data";
import Link from "next/link";

function LetterForm() {
  const searchParams = useSearchParams();
  const preState = searchParams.get("state") || "";

  const [formData, setFormData] = useState({
    state: preState,
    tenantName: "",
    tenantAddress: "",
    landlordName: "",
    landlordAddress: "",
    unitAddress: "",
    monthlyRent: searchParams.get("rent") || "",
    leaseEndDate: "",
    moveOutDate: "",
    reason: "relocation",
    reasonDetails: "",
  });

  const [loading, setLoading] = useState(false);
  const [letterPreview, setLetterPreview] = useState("");
  const [paid, setPaid] = useState(false);

  const states = getStateList();

  // Check if returning from successful payment
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("success") === "true") {
      setPaid(true);
      // Load letter from localStorage
      const saved = localStorage.getItem("breaklease_letter");
      if (saved) setLetterPreview(saved);
    }
  }, []);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePreview = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.letter) {
        setLetterPreview(data.letter);
        localStorage.setItem("breaklease_letter", data.letter);
        localStorage.setItem("breaklease_form", JSON.stringify(formData));
      }
    } catch {
      alert("Error generating preview. Please try again.");
    }
    setLoading(false);
  };

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          state: formData.state,
          returnUrl: window.location.href,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        // No Stripe configured — allow download anyway (demo mode)
        setPaid(true);
      }
    } catch {
      // Fallback: demo mode
      setPaid(true);
    }
    setLoading(false);
  };

  const handleDownload = () => {
    const blob = new Blob([letterPreview], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lease-break-notice-${formData.state || "letter"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const stateInfo = formData.state ? STATE_DATA[formData.state] : null;

  return (
    <main className="min-h-screen max-w-3xl mx-auto px-6 py-12">
      <Link href="/" className="text-gray-500 hover:text-gray-300 mb-8 inline-block">
        ← Back to Calculator
      </Link>

      <h1 className="text-3xl font-bold mb-2">Generate Your Lease Break Letter</h1>
      <p className="text-gray-400 mb-8">
        Professional termination notice with state-specific statute citations.
      </p>

      {!letterPreview ? (
        <div className="space-y-6">
          {/* State */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">State</label>
            <select
              value={formData.state}
              onChange={(e) => handleChange("state", e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
            >
              <option value="">Select state...</option>
              {states.map((s) => (
                <option key={s.abbrev} value={s.abbrev}>{s.name}</option>
              ))}
            </select>
          </div>

          {stateInfo && (
            <div className="p-4 bg-blue-900/20 border border-blue-800/30 rounded-lg">
              <p className="text-sm text-blue-300">
                <strong>{stateInfo.state}:</strong> {stateInfo.mitigationDuty
                  ? `Landlord has mitigation duty under ${stateInfo.statute}. Your letter will cite this.`
                  : `⚠️ No mitigation duty. Your letter will emphasize cooperation and finding a replacement tenant.`}
              </p>
            </div>
          )}

          {/* Reason */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Reason for Breaking Lease</label>
            <select
              value={formData.reason}
              onChange={(e) => handleChange("reason", e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
            >
              <option value="relocation">Job Relocation / Personal Move</option>
              <option value="financial">Financial Hardship</option>
              <option value="military">Military Orders (SCRA)</option>
              <option value="domestic_violence">Domestic Violence / Safety</option>
              <option value="uninhabitable">Uninhabitable Conditions</option>
              <option value="other">Other</option>
            </select>
          </div>

          {(formData.reason === "uninhabitable" || formData.reason === "other") && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Details</label>
              <textarea
                value={formData.reasonDetails}
                onChange={(e) => handleChange("reasonDetails", e.target.value)}
                rows={3}
                placeholder="Describe the specific conditions or circumstances..."
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
              />
            </div>
          )}

          {/* Names and addresses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Your Full Name</label>
              <input
                type="text"
                value={formData.tenantName}
                onChange={(e) => handleChange("tenantName", e.target.value)}
                placeholder="Jane Doe"
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Landlord / Management Name</label>
              <input
                type="text"
                value={formData.landlordName}
                onChange={(e) => handleChange("landlordName", e.target.value)}
                placeholder="ABC Property Management"
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Your Current Address (Unit Address)</label>
            <input
              type="text"
              value={formData.unitAddress}
              onChange={(e) => { handleChange("unitAddress", e.target.value); handleChange("tenantAddress", e.target.value); }}
              placeholder="123 Main St, Apt 4B, City, State ZIP"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Landlord&apos;s Address</label>
            <input
              type="text"
              value={formData.landlordAddress}
              onChange={(e) => handleChange("landlordAddress", e.target.value)}
              placeholder="456 Management Ave, City, State ZIP"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
            />
          </div>

          {/* Dates and rent */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Monthly Rent ($)</label>
              <input
                type="number"
                value={formData.monthlyRent}
                onChange={(e) => handleChange("monthlyRent", e.target.value)}
                placeholder="1,500"
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Lease End Date</label>
              <input
                type="date"
                value={formData.leaseEndDate}
                onChange={(e) => handleChange("leaseEndDate", e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Planned Move-Out Date</label>
              <input
                type="date"
                value={formData.moveOutDate}
                onChange={(e) => handleChange("moveOutDate", e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            onClick={handlePreview}
            disabled={loading || !formData.state || !formData.tenantName || !formData.landlordName}
            className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-lg text-lg transition"
          >
            {loading ? "Generating..." : "Preview My Letter"}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Letter preview */}
          <div className="bg-white text-gray-900 rounded-xl p-8 font-mono text-sm whitespace-pre-wrap leading-relaxed">
            {paid ? letterPreview : letterPreview.split("\n").slice(0, 15).join("\n") + "\n\n[... Preview truncated. Purchase to see full letter ...]"}
          </div>

          {!paid ? (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 border border-red-800/30 rounded-xl p-6 text-center">
                <h3 className="text-xl font-bold mb-2">Unlock Your Full Letter — $9.99</h3>
                <p className="text-gray-400 mb-4">
                  Complete letter with state-specific citations, mitigation clause, and certified mail instructions.
                </p>
                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-lg transition"
                >
                  {loading ? "Loading..." : "Purchase & Download — $9.99"}
                </button>
                <p className="text-xs text-gray-500 mt-3">Secure payment via Stripe. Instant download after purchase.</p>
              </div>
              <button
                onClick={() => setLetterPreview("")}
                className="w-full py-3 border border-gray-700 text-gray-400 rounded-lg hover:border-gray-500 transition"
              >
                ← Edit My Information
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-green-900/20 border border-green-800/30 rounded-xl p-6 text-center">
                <h3 className="text-xl font-bold text-green-400 mb-2">✅ Letter Ready!</h3>
                <p className="text-gray-400 mb-4">
                  Your professional lease termination letter is ready for download.
                </p>
                <button
                  onClick={handleDownload}
                  className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg text-lg transition"
                >
                  Download Letter (.txt)
                </button>
              </div>

              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-3">📮 Next Steps</h3>
                <ol className="space-y-2 text-gray-300 list-decimal pl-5">
                  <li>Print the letter on plain white paper</li>
                  <li>Sign where indicated</li>
                  <li>Send via <strong>USPS Certified Mail, Return Receipt Requested</strong></li>
                  <li>Keep a copy + the certified mail tracking number</li>
                  <li>Keep the green return receipt card when it comes back — this is your proof of delivery</li>
                </ol>
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}

export default function LetterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-400">Loading...</div>}>
      <LetterForm />
    </Suspense>
  );
}
