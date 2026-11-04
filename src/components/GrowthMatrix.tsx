const pillars = [
  {
    iconBg: "bg-primary-container/30",
    icon: "precision_manufacturing",
    iconColor: "text-primary",
    label: "Pillar 01 / Systematic Scale",
    labelColor: "text-primary",
    title: "Algorithmic Paid Acquisition",
    body: "Hyper-targeted Meta, Google, LinkedIn & programmatic bidding engines fine-tuned with first-party data signals. We eliminate algorithmic drift through automated predictive budget switching and high-intent audience lookalikes.",
    tags: [
      { text: "ROAS Optimization", color: "text-secondary" },
      { text: "Predictive Bidding", color: "text-secondary" },
      { text: "LinkedIn ABM Engine", color: "text-secondary" },
      { text: "Programmatic DSP", color: "text-secondary" },
    ],
  },
  {
    iconBg: "bg-tertiary-container/30",
    icon: "filter_alt",
    iconColor: "text-tertiary",
    label: "Pillar 02 / Revenue Velocity",
    labelColor: "text-tertiary",
    title: "CRO & Funnel Engineering",
    body: "High-velocity multivariate testing, behavioral heat-mapping, micro-segmentation, and frictionless checkout flows. We systematically neutralize drop-off bottlenecks across the entire landing page and product activation journey.",
    tags: [
      { text: "A/B Multivariate Engine", color: "text-tertiary" },
      { text: "Dynamic Personalization", color: "text-tertiary" },
      { text: "Micro-Conversion Loops", color: "text-tertiary" },
      { text: "Frictionless Checkout", color: "text-tertiary" },
    ],
  },
  {
    iconBg: "bg-secondary-container/30",
    icon: "auto_awesome_motion",
    iconColor: "text-secondary",
    label: "Pillar 03 / Creative Supremacy",
    labelColor: "text-secondary",
    title: "Brand Positioning & Creative Studio",
    body: "Institutional narrative development, bespoke 3D motion ads, viral organic loops, and brand elevation. We turn commoditized B2B platforms into coveted category-defining icons with ultra-high asset velocity.",
    tags: [
      { text: "3D Cinematic Motion", color: "text-on-surface-variant" },
      { text: "Strategic Narrative", color: "text-on-surface-variant" },
      { text: "Executive Thought Studio", color: "text-on-surface-variant" },
      { text: "UGC & Viral Assets", color: "text-on-surface-variant" },
    ],
  },
  {
    iconBg: "bg-primary-container/30",
    icon: "insights",
    iconColor: "text-primary",
    label: "Pillar 04 / Compounded Telemetry",
    labelColor: "text-primary",
    title: "Predictable Revenue & LTV Modeling",
    body: "Retention mechanics, automated lifecycle workflows, predictive churn alerts, and multi-touch sovereign attribution dashboards that expose the real financial incremental lift behind every marketing dollar spent.",
    tags: [
      { text: "Multi-Touch Attribution", color: "text-primary" },
      { text: "LTV Expansion Loops", color: "text-primary" },
      { text: "Churn Mitigation Bots", color: "text-primary" },
      { text: "Real-time Telemetry", color: "text-primary" },
    ],
  },
];

export default function GrowthMatrix() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl gap-space-md">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-code text-label-code uppercase tracking-wider">
            Enterprise Architecture
          </div>
          <h2 className="mt-space-xs font-headline-lg text-headline-lg text-on-surface tracking-tight">
            The HQ Growth Matrix
          </h2>
        </div>
        <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
          Modular, vertically integrated acquisition and monetization frameworks
          tuned for exponential software and platform scale.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-desktop">
        {pillars.map((p, i) => (
          <div
            key={i}
            className="p-space-xl rounded-2xl bg-surface-container/60 backdrop-blur-xl shadow-xl flex flex-col justify-between hover:bg-surface-container-high/70 transition-all group"
          >
            <div>
              <div
                className={`w-12 h-12 rounded-xl ${p.iconBg} flex items-center justify-center mb-space-md group-hover:scale-110 transition-transform`}
              >
                <span className={`material-symbols-outlined ${p.iconColor} text-[26px]`}>
                  {p.icon}
                </span>
              </div>
              <span className={`font-label-code text-label-code ${p.labelColor} uppercase tracking-wider`}>
                {p.label}
              </span>
              <h3 className="mt-1 font-headline-md text-headline-md text-on-surface font-bold">
                {p.title}
              </h3>
              <p className="mt-space-sm font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {p.body}
              </p>
            </div>
            <div className="mt-space-lg flex flex-wrap gap-2 pt-space-md">
              {p.tags.map((tag, j) => (
                <span
                  key={j}
                  className={`px-3 py-1 rounded-full bg-surface-container-highest ${tag.color} font-label-badge text-label-badge`}
                >
                  {tag.text}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
