import Image from "next/image";

const cases = [
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuADufZifPxoS5a2DyrGEprxRweEjajRbxIWma37td8tVpHh87bBmbScnZj9Xg7keghoh248v6uoSV7UbJllss5IuFqT2lLq1BwuoBM77RaJkRFWm_ioaTstTYmISbcq2q1RCx2JVmX3-M43yecTuBAe3N20Lz6HNh3vRAXzJ-WrxQKQslkkZTq8wMwItQjSsIQZWGp-Q2tBym_ZqgQ8fiJHvDRJRgBBoXEM05PtjsDd",
    alt: "Futuristic high-tech financial dashboard displaying multi-million dollar ARR metrics",
    badge: "Series B Fintech",
    badgeColor: "text-tertiary",
    metric: "$4M → $28M ARR",
    duration: "14 Months",
    durationBg: "bg-primary-container text-on-primary",
    title: "Scaling Cross-Border Treasury Infrastructure",
    body: "Re-engineered the complete customer acquisition infrastructure using localized programmatic search, LinkedIn intent enrichment, and hyper-personalized landing pages.",
    quote:
      '"HQ Marketing Solutions didn\'t just run ads—they operated as an embedded quantitative revenue team that made our board meetings effortless."',
    avatarBg: "bg-primary",
    avatarText: "text-on-primary",
    avatar: "A",
    author: "Marc Chen, Chief Marketing Officer",
  },
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1KKwBM07vZFEkpZuHntacRiI2375xtqxzUYp3d2_uTXDCKSZyZwyFRX9iwsTnoHRR1vzYimU7qb6ZGo5cTuriDGP_aO5BnToLUwDoZRZmtwMYg5bmqqWp2v9SJP5BRhzeuXnh4IWcRlaAZznYMDLqPeIXFwQ6t30S881E-jy54bmh8n1f7Urho6zE-XTKtJ8Ta6LuXb11s1-wNGnzevHevJNjR1TCxkt7XeubMo22",
    alt: "Sophisticated modern enterprise cloud platform user interface on a workstation display",
    badge: "DevSecOps Enterprise SaaS",
    badgeColor: "text-secondary",
    metric: "-54% CAC Reduction",
    duration: "3.2x Lead Volume",
    durationBg: "bg-tertiary-container text-on-tertiary",
    title: "Tripling Enterprise SQLs While Slashing Acquisition Cost",
    body: "Deployed proprietary signal-matching on Google & LinkedIn targeting Fortune 1000 CISOs, backed by technical product-led interactive demo sandboxes.",
    quote:
      '"Our customer acquisition cost plummeted by half in 90 days. We went from burning cash to profitable net expansions consistently."',
    avatarBg: "bg-tertiary",
    avatarText: "text-on-tertiary",
    avatar: "S",
    author: "Elena Rostova, VP of Growth",
  },
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXWf9m7PUwsHn1ykVIYJocRqomk7w9ipY-17lvxOnSn3FCmJJ50jzBUwh9KUSbEEAD0cAOPvMwe3Z5ZT6UJyKhqM7c6EYpi95BAlEB_ndTns0TYOHIvLc-5A7RJSqehdZcUp5GBkAKJrJOJUvNAOu7dQSCF6mFH5Fr34_FxZngL3WIXEpAtwsCtR-ETYD-gZiSiskR4bnSBgey5VBwGI4O088RqARPYdJNSo6gsjzR",
    alt: "High-end editorial luxury consumer lifestyle product visuals on sleek display mockup",
    badge: "Global Omnichannel DTC",
    badgeColor: "text-primary",
    metric: "$14.2M Generated",
    duration: "Q4 Campaign",
    durationBg: "bg-surface-container-highest text-on-surface",
    title: "Multi-Channel Creative Automation at Global Scale",
    body: "Automated 400+ dynamic video creative variations across TikTok, Meta, and YouTube with automated live inventory bidding feeds across 14 sovereign countries.",
    quote:
      '"HQ Marketing Solutions is light years ahead of ordinary digital agencies. Their creative engine produced unprecedented organic lift."',
    avatarBg: "bg-secondary",
    avatarText: "text-on-secondary",
    avatar: "D",
    author: "David K., Founder & Managing Director",
  },
];

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="w-full max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl gap-space-md">
        <div>
          <span className="font-label-code text-label-code text-secondary uppercase tracking-widest">
            Empirical Validation
          </span>
          <h2 className="mt-space-xs font-headline-lg text-headline-lg text-on-surface tracking-tight">
            Institutional Case Studies
          </h2>
        </div>
        <div className="flex items-center gap-space-sm">
          <span className="px-space-md py-1.5 rounded-full bg-surface-container font-label-badge text-label-badge text-on-surface-variant">
            Over $1.2B Enterprise Value Accelerated
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {cases.map((c, i) => (
          <div
            key={i}
            className="rounded-2xl bg-surface-container/60 backdrop-blur-xl shadow-xl overflow-hidden flex flex-col group hover:bg-surface-container-high transition-all"
          >
            {/* Image */}
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={c.img}
                alt={c.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/40 to-transparent" />
              <div className="absolute top-4 left-4">
                <span
                  className={`px-3 py-1 rounded-full bg-surface-dim/80 backdrop-blur-md ${c.badgeColor} font-label-badge text-label-badge font-semibold`}
                >
                  {c.badge}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="font-label-metric text-lg text-on-surface font-extrabold">
                  {c.metric}
                </span>
                <span
                  className={`px-2 py-0.5 rounded ${c.durationBg} font-label-code text-label-code font-bold`}
                >
                  {c.duration}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {c.title}
                </h3>
                <p className="mt-space-xs font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {c.body}
                </p>
              </div>
              <div className="pt-space-sm bg-surface-container-low/50 p-space-sm rounded-xl">
                <p className="font-body-sm text-body-sm italic text-on-surface">
                  {c.quote}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-full ${c.avatarBg} flex items-center justify-center ${c.avatarText} text-xs font-bold`}
                  >
                    {c.avatar}
                  </div>
                  <span className="font-label-code text-label-code text-on-surface font-medium">
                    {c.author}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
