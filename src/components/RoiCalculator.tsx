"use client";

import { useState } from "react";

function formatDollars(n: number) {
  return "$" + Number(n).toLocaleString("en-US");
}

export default function RoiCalculator() {
  const [spend, setSpend] = useState(120000);

  const multiplier = parseFloat((3.2 + (spend / 500000) * 1.4).toFixed(1));
  const quarterlyPipeline = Math.round(spend * 3 * multiplier);

  return (
    <section
      id="growth-estimator"
      className="w-full max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl"
    >
      <div className="relative p-space-xl rounded-3xl bg-surface-container-low/90 backdrop-blur-2xl shadow-2xl overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-center">
          {/* Left: Configuration */}
          <div className="lg:col-span-6 flex flex-col gap-space-md">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high w-fit">
              <span className="material-symbols-outlined text-tertiary text-[18px]">
                calculate
              </span>
              <span className="font-label-code text-label-code text-tertiary uppercase tracking-wider">
                Predictive Telemetry Engine
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Calculate Your 90-Day Pipeline Expansion
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Input your existing performance metrics to benchmark projected
              capital efficiencies using the validated HQ Attribution Protocol.
            </p>

            <div className="mt-space-md flex flex-col gap-space-lg">
              {/* Budget slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label
                    htmlFor="spend-range"
                    className="font-body-sm text-body-sm text-on-surface font-medium"
                  >
                    Monthly Marketing Budget
                  </label>
                  <span className="font-label-metric text-xl font-bold text-primary">
                    {formatDollars(spend)} / mo
                  </span>
                </div>
                <input
                  id="spend-range"
                  type="range"
                  min={50000}
                  max={500000}
                  step={10000}
                  value={spend}
                  onChange={(e) => setSpend(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between font-label-code text-label-code text-outline mt-1">
                  <span>$50,000</span>
                  <span>$250,000</span>
                  <span>$500,000+</span>
                </div>
              </div>

              {/* Value driver toggles */}
              <div className="grid grid-cols-2 gap-space-sm">
                <div className="p-space-sm rounded-lg bg-surface-container flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-tertiary text-[20px]">
                    verified
                  </span>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm font-semibold text-on-surface">
                      Target CAC Target
                    </span>
                    <span className="font-label-code text-label-code text-on-surface-variant">
                      -42% Compression
                    </span>
                  </div>
                </div>
                <div className="p-space-sm rounded-lg bg-surface-container flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-secondary text-[20px]">
                    hub
                  </span>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm font-semibold text-on-surface">
                      Conversion Rate
                    </span>
                    <span className="font-label-code text-label-code text-on-surface-variant">
                      +3.1x Lift
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Output */}
          <div className="lg:col-span-6 p-space-xl rounded-2xl bg-surface-container-highest/50 backdrop-blur-xl shadow-xl flex flex-col gap-space-lg">
            <div>
              <span className="font-label-code text-label-code text-outline uppercase tracking-wider">
                Projected 90-Day Net Pipeline Generated
              </span>
              <div className="mt-2 font-display-hero text-headline-lg font-black text-on-surface tracking-tight bg-gradient-to-r from-on-surface via-primary to-tertiary bg-clip-text text-transparent">
                {formatDollars(quarterlyPipeline)}
              </div>
              <div className="mt-2 flex items-center gap-2 text-tertiary font-label-badge text-label-badge">
                <span className="material-symbols-outlined text-[16px]">trending_up</span>
                <span>
                  Estimated {multiplier}x ROI Multiplier via HQ Sovereign Model
                </span>
              </div>
            </div>

            {/* SVG projection chart */}
            <div className="w-full h-24 bg-surface-container-lowest/60 rounded-xl p-3 flex flex-col justify-end">
              <svg
                className="w-full h-16 text-primary"
                viewBox="0 0 300 60"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="M0,55 Q50,50 100,42 T200,24 T300,4"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                />
                <path
                  d="M0,55 Q50,50 100,42 T200,24 T300,4 L300,60 L0,60 Z"
                  fill="currentColor"
                  fillOpacity="0.1"
                />
                <circle cx="300" cy="4" r="4" fill="#4cd7f6" />
              </svg>
              <div className="flex justify-between items-center text-outline font-label-code text-label-code pt-1">
                <span>Day 0 (Baseline)</span>
                <span>Day 45 (Inflection)</span>
                <span>Day 90 (Compounded)</span>
              </div>
            </div>

            {/* Email capture */}
            <div className="flex flex-col gap-space-xs">
              <label className="font-body-sm text-body-sm font-medium text-on-surface">
                Lock In Your Predictive Growth Dossier
              </label>
              <form
                className="flex flex-col sm:flex-row gap-space-xs"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Growth Dossier dispatched to enterprise inbox.");
                }}
              >
                <input
                  type="email"
                  required
                  placeholder="vp-growth@enterprise.com"
                  className="flex-1 px-space-md py-3 rounded-full bg-surface-container text-on-surface placeholder:text-outline text-body-sm font-body-sm focus:outline-none shadow-sm"
                />
                <button
                  type="submit"
                  className="px-space-lg py-3 rounded-full bg-primary-container text-on-primary font-body-sm text-body-sm font-semibold hover:bg-primary transition-all shadow-[0_0_20px_rgba(124,58,237,0.4)] whitespace-nowrap"
                >
                  Unlock Forecast
                </button>
              </form>
              <span className="font-label-code text-label-code text-outline text-xs mt-1">
                Strict confidentiality assured. Non-disclosure covered by HQ Vault.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
