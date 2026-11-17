import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop pt-space-xl pb-space-xl flex flex-col items-center text-center">
      <Image
        src="/hq-logo.jpeg"
        alt="HQ Marketing Solutions"
        width={176}
        height={176}
        className="w-36 h-36 sm:w-44 sm:h-44 object-contain mb-space-sm"
      />
      {/* Brand Motto / Headliner Pill */}
      <div className="inline-flex items-center gap-2 sm:gap-space-sm px-3.5 sm:px-space-md py-1.5 sm:py-2 rounded-full bg-surface-container-high/70 backdrop-blur-md border border-outline-variant/40 shadow-sm">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-tertiary"></span>
        </span>
        <span className="font-label-badge text-xs sm:text-label-badge text-primary uppercase tracking-widest font-extrabold">
          Strategy • Creativity • Results
        </span>
        <span className="w-1 h-1 rounded-full bg-outline-variant hidden sm:inline-block"></span>
        <span className="font-label-badge text-xs sm:text-label-badge text-on-surface-variant font-medium hidden sm:inline-block">
          Enterprise Growth Engine
        </span>
      </div>

      {/* Main Headline with Headliner */}
      <h1 className="mt-space-md max-w-5xl font-display-hero text-display-hero-mobile md:text-display-hero text-on-surface tracking-tight leading-[1.08] font-extrabold">
        Strategy. Creativity.{" "}
        <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
          Results.
        </span>
      </h1>

      {/* Secondary Subhead */}
      <p className="mt-space-sm max-w-3xl font-headline-sm text-base sm:text-lg md:text-xl font-semibold text-on-surface/90 tracking-tight">
        Engineered For Exponential Brand Velocity &amp; Predictable Pipeline
      </p>

      {/* Subtitle Description */}
      <p className="mt-space-xs max-w-3xl font-body-lg text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
        HQ Marketing Solutions partners with visionary tech enterprises and scale-ups to
        deploy full-funnel acquisition architectures, algorithmic creative
        testing, and multi-touch revenue attribution.
      </p>

      {/* CTAs */}
      <div className="mt-space-xl flex flex-wrap items-center justify-center gap-space-md">
        <a
          href="#growth-estimator"
          className="group px-space-xl py-4 rounded-full bg-primary-container text-on-primary font-body-md text-body-md font-semibold shadow-[0_0_32px_rgba(11,78,162,0.45)] hover:shadow-[0_0_44px_rgba(11,78,162,0.7)] hover:bg-primary transition-all flex items-center gap-space-sm"
        >
          <span>Request Growth Blueprint</span>
          <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
            arrow_forward
          </span>
        </a>
        <a
          href="#case-studies"
          className="px-space-lg py-4 rounded-full bg-surface-container-high/60 backdrop-blur-md text-on-surface hover:bg-surface-container-highest font-body-md text-body-md font-medium transition-all shadow-md flex items-center gap-space-sm"
        >
          <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-[14px]">
              play_arrow
            </span>
          </span>
          <span>Explore Verified Case Studies</span>
        </a>
      </div>

      {/* Social Proof Bar */}
      <div className="mt-space-xl pt-space-lg w-full max-w-5xl flex flex-col items-center gap-space-md">
        <span className="font-label-code text-label-code uppercase tracking-widest text-outline">
          Trusted by over 140+ high-growth market leaders
        </span>
        <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-space-md items-center justify-center opacity-70">
          {[
            { icon: "cloud_sync", color: "text-secondary", name: "CloudScale" },
            { icon: "account_balance_wallet", color: "text-primary", name: "NexusPay" },
            { icon: "neurology", color: "text-tertiary", name: "Synthetix" },
            { icon: "database", color: "text-secondary", name: "HyperData" },
            { icon: "hub", color: "text-tertiary", name: "Vertex AI" },
          ].map((brand, i) => (
            <div
              key={i}
              className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-surface-container-low/40${i === 4 ? " col-span-2 md:col-span-1" : ""}`}
            >
              <span className={`material-symbols-outlined ${brand.color} text-[22px]`}>
                {brand.icon}
              </span>
              <span className="font-headline-sm text-base tracking-tight font-bold text-on-surface">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
