const steps = [
  {
    num: "01",
    hoverColor: "group-hover:text-primary/60",
    labelColor: "text-primary",
    label: "Weeks 1 — 2",
    title: "Data & Full-Stack Audit",
    body: "Diagnostic audit of historic analytics, CRM telemetry, customer segmentation, tracking leaks, and creative decay signals.",
    checkColor: "text-tertiary",
    checkLabel: "Attribution Baseline Report",
  },
  {
    num: "02",
    hoverColor: "group-hover:text-secondary/60",
    labelColor: "text-secondary",
    label: "Weeks 3 — 4",
    title: "Creative & Funnel Sprint",
    body: "Production of high-resonance creative assets, landing page micro-funnels, interactive demo sandboxes, and copy angles.",
    checkColor: "text-secondary",
    checkLabel: "30+ Modular Creative Assets",
  },
  {
    num: "03",
    hoverColor: "group-hover:text-tertiary/60",
    labelColor: "text-tertiary",
    label: "Weeks 5 — 8",
    title: "Precision Bidding & Testing",
    body: "Aggressive multivariant audience isolation across major channels, real-time bid pacing, and friction reduction on all paths.",
    checkColor: "text-tertiary",
    checkLabel: "Algorithmic Signal Stability",
  },
  {
    num: "04",
    hoverColor: "group-hover:text-primary/60",
    labelColor: "text-primary",
    label: "Weeks 9 — 12",
    title: "Scale, Automation & Moat",
    body: "Capital deployment escalation, LTV compounding lifecycle flows, programmatic retargeting loops, and sovereign executive dashboards.",
    checkColor: "text-primary",
    checkLabel: "Automated Market Dominance",
  },
];

export default function Methodology() {
  return (
    <section
      id="methodology"
      className="w-full max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl"
    >
      <div className="text-center max-w-3xl mx-auto mb-space-xl">
        <span className="font-label-code text-label-code text-primary uppercase tracking-widest">
          Predictable Deployment
        </span>
        <h2 className="mt-space-xs font-headline-lg text-headline-lg text-on-surface tracking-tight">
          The 90-Day HQ Protocol
        </h2>
        <p className="mt-space-xs font-body-md text-body-md text-on-surface-variant">
          A disciplined, institutional roadmap engineered to identify leakages,
          deploy high-converting creative engines, and achieve structural
          pipeline dominance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {steps.map((s, i) => (
          <div
            key={i}
            className="p-space-lg rounded-2xl bg-surface-container/70 backdrop-blur-xl shadow-lg flex flex-col justify-between relative group hover:bg-surface-container-high transition-all"
          >
            <div
              className={`font-display-hero text-3xl font-black text-outline/30 ${s.hoverColor} transition-colors`}
            >
              {s.num}
            </div>
            <div className="my-space-md">
              <span
                className={`font-label-code text-label-code ${s.labelColor} uppercase tracking-wider`}
              >
                {s.label}
              </span>
              <h3 className="mt-1 font-headline-sm text-headline-sm text-on-surface font-bold">
                {s.title}
              </h3>
              <p className="mt-space-xs font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {s.body}
              </p>
            </div>
            <div className="pt-space-sm flex items-center gap-1.5 text-on-surface-variant font-label-badge text-label-badge">
              <span
                className={`material-symbols-outlined text-[16px] ${s.checkColor}`}
              >
                check_circle
              </span>
              <span>{s.checkLabel}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
