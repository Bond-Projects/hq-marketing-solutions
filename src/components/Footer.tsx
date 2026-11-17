"use client";

import Image from "next/image";

const footerLinks = [
  {
    heading: "Growth Engine",
    links: [
      "Pipeline Architecture",
      "Demand Synthesis",
      "ABM Orchestration",
      "RevOps Intelligence",
    ],
  },
  {
    heading: "Proof Points",
    links: [
      "Enterprise SaaS",
      "Fintech Scaleups",
      "Client Testimonials",
      "Attribution Models",
    ],
  },
  {
    heading: "Framework",
    links: [
      "The HQ Protocol",
      "Signal Detection",
      "ROI Calculator",
      "Data Governance",
    ],
  },
  {
    heading: "Company",
    links: ["Leadership", "Careers", "Press & Media", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-lowest backdrop-blur-2xl">
      <div className="w-full max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl flex flex-col gap-space-xl">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-desktop items-start">
          {/* Brand column */}
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <Image
                src="/hq-logo.jpeg"
                alt="HQ Marketing Solutions"
                width={64}
                height={64}
                className="h-16 w-16 object-contain shrink-0"
              />
              <span className="font-headline-sm text-headline-sm text-on-surface">
                HQ Marketing Solutions
              </span>
              <span className="px-space-sm py-space-xs rounded-full bg-surface-container-high text-tertiary font-label-badge text-label-badge font-semibold">
                Strategy • Creativity • Results
              </span>
            </div>
            <p className="text-on-surface-variant font-body-sm text-body-sm max-w-md">
              Engineering hyper-scale pipeline acceleration, sovereign attribution
              modeling, and enterprise demand orchestration for Fortune 500
              leadership.
            </p>
            <div className="flex flex-wrap items-center gap-space-sm">
              {[
                { icon: "verified_user", label: "SOC2 Type II" },
                { icon: "lock", label: "ISO 27001 Certified" },
                { icon: "military_tech", label: "Top 1% Growth Agency" },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container text-on-surface font-label-badge text-label-badge"
                >
                  <span className="material-symbols-outlined text-tertiary text-[16px]">
                    {badge.icon}
                  </span>
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 flex flex-col gap-space-sm">
            <span className="font-label-code text-label-code uppercase tracking-wider text-primary">
              Executive Intelligence Briefing
            </span>
            <p className="text-on-surface-variant font-body-sm text-body-sm">
              Quarterly quantitative research on B2B demand elasticity and
              sovereign telemetry.
            </p>
            <form
              className="flex items-center gap-space-xs rounded-full bg-surface-container p-space-xs"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="executive@enterprise.com"
                className="w-full bg-transparent px-space-md py-space-xs text-on-surface placeholder:text-outline text-body-sm font-body-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-space-md py-space-xs rounded-full bg-primary-container text-on-primary font-body-sm text-body-sm font-semibold hover:bg-primary hover:text-on-primary-fixed transition-colors flex items-center gap-space-xs"
              >
                <span>Subscribe</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </form>
          </div>

          {/* HQ */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <span className="font-label-code text-label-code uppercase tracking-wider text-secondary">
              Global Headquarters
            </span>
            <div className="space-y-space-xs text-on-surface-variant font-body-sm text-body-sm">
              <p>
                <span className="text-on-surface font-medium">New York:</span>{" "}
                One World Trade Center, Suite 8400
              </p>
              <p>
                <span className="text-on-surface font-medium">London:</span>{" "}
                22 Bishopsgate, Level 38
              </p>
              <p>
                <span className="text-on-surface font-medium">Singapore:</span>{" "}
                Marina Bay Financial Centre, Tower 2
              </p>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-gutter py-space-lg">
          {footerLinks.map((col) => (
            <div key={col.heading} className="flex flex-col gap-space-sm">
              <span className="font-label-code text-label-code text-on-surface uppercase">
                {col.heading}
              </span>
              {col.links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-on-surface-variant hover:text-on-surface font-body-sm text-body-sm transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}

          {/* Social */}
          <div className="flex flex-col gap-space-sm col-span-2 sm:col-span-1">
            <span className="font-label-code text-label-code text-on-surface uppercase">
              Network
            </span>
            <div className="flex items-center gap-space-sm">
              {["public", "share", "dataset"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">{icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-space-md flex flex-col md:flex-row items-center justify-between gap-space-md text-on-surface-variant font-body-sm text-body-sm">
          <p>© 2025 HQ Marketing Solutions Institutional Growth Inc. All rights reserved.</p>
          <div className="flex items-center gap-space-lg">
            {["Privacy Policy", "Terms of Engagement", "Security Portal"].map(
              (link) => (
                <a key={link} href="#" className="hover:text-on-surface transition-colors">
                  {link}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
