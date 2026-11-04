const metrics = [
  {
    label: "Total Pipeline Impact",
    icon: "trending_up",
    iconColor: "text-primary",
    glowColor: "bg-primary/10 group-hover:bg-primary/20",
    value: "$480M+",
    description: "Validated Gross Revenue Generated",
    footerIcon: "verified",
    footerColor: "text-tertiary",
    footer: "Audited across 55+ client balance sheets",
  },
  {
    label: "First-Year Return",
    icon: "bolt",
    iconColor: "text-tertiary",
    glowColor: "bg-tertiary/10 group-hover:bg-tertiary/20",
    value: "340%",
    description: "Average Year-1 ROI Escalation",
    footerIcon: "north_east",
    footerColor: "text-secondary",
    footer: "+84% vs industry baseline benchmarks",
  },
  {
    label: "Sales Compression",
    icon: "speed",
    iconColor: "text-secondary",
    glowColor: "bg-secondary/10 group-hover:bg-secondary/20",
    value: "4.2x",
    description: "Faster Deal Pipeline Velocity",
    footerIcon: "timelapse",
    footerColor: "text-tertiary",
    footer: "Cycle reduced from 88 to 21 days avg",
  },
  {
    label: "Partner Loyalty",
    icon: "shield_with_heart",
    iconColor: "text-primary",
    glowColor: "bg-primary/10 group-hover:bg-primary/20",
    value: "98.4%",
    description: "Client Retention Across 3+ Years",
    footerIcon: "star",
    footerColor: "text-primary",
    footer: "Net Promoter Score: +89 Institutional",
  },
];

export default function Metrics() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-lg">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {metrics.map((m, i) => (
          <div
            key={i}
            className="relative p-space-lg rounded-xl bg-surface-container/70 backdrop-blur-xl shadow-lg flex flex-col justify-between overflow-hidden group hover:bg-surface-container-high transition-all"
          >
            {/* Glow blob */}
            <div
              className={`absolute top-0 right-0 w-24 h-24 ${m.glowColor} rounded-full blur-2xl pointer-events-none transition-all`}
            />
            <div className="flex items-center justify-between mb-space-sm">
              <span className="font-label-code text-label-code uppercase tracking-wider text-outline">
                {m.label}
              </span>
              <span className={`material-symbols-outlined ${m.iconColor} text-[20px]`}>
                {m.icon}
              </span>
            </div>
            <div>
              <div className="font-label-metric text-label-metric text-on-surface font-extrabold tracking-tight">
                {m.value}
              </div>
              <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                {m.description}
              </p>
            </div>
            <div
              className={`mt-space-md pt-space-xs flex items-center gap-1.5 ${m.footerColor} font-label-badge text-label-badge`}
            >
              <span className="material-symbols-outlined text-[14px]">{m.footerIcon}</span>
              <span>{m.footer}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
