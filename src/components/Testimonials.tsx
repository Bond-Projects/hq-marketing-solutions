const testimonials = [
  {
    quote:
      '"Their telemetry revealed that 40% of our ad spend was eating cannibalized brand equity. Within three weeks of adjusting our tracking architecture, our blended payback period shrank from 14 months to 4.2 months."',
    initials: "SK",
    avatarBg: "bg-primary-container",
    avatarText: "text-on-primary",
    name: "Sarah Kowalski",
    role: "Chief Revenue Officer, HyperScale Ops",
  },
  {
    quote:
      '"Most agencies send pretty PowerPoint slides and deliver zero pipeline. HQ Marketing Solutions plugged directly into our Snowflake data warehouse, deployed automated creative loops, and scaled our North American ARR past $40M."',
    initials: "TA",
    avatarBg: "bg-secondary-container",
    avatarText: "text-on-secondary",
    name: "Tariq Al-Mansoor",
    role: "Co-Founder & CEO, PayMatrix",
  },
  {
    quote:
      '"The speed of creative iteration is incomprehensible. We went from one mediocre video ad per month to over 40 bespoke high-performing assets testing concurrently. Our pipeline conversion rate tripled within two quarters."',
    initials: "JR",
    avatarBg: "bg-tertiary-container",
    avatarText: "text-on-tertiary",
    name: "Jessica Reynolds",
    role: "Head of Global Demand Gen, Nexus Security",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="w-full max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl"
    >
      {/* Industry Acclaim Callout */}
      <div className="mb-space-xl p-space-lg rounded-2xl bg-surface-container-high/40 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-space-md shadow-md">
        <div className="flex items-center gap-space-md">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-primary text-[28px]">
              format_quote
            </span>
          </div>
          <div>
            <p className="font-headline-sm text-lg text-on-surface font-semibold">
              "HQ Marketing Solutions has rewritten the executive growth playbook, bridging
              mathematical attribution with world-class brand artistry."
            </p>
            <span className="font-label-code text-label-code text-outline uppercase tracking-wider">
              Forbes Growth Tech Review • 2024 Institutional Agency Index
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-primary shrink-0">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
          ))}
        </div>
      </div>

      {/* Testimonial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="p-space-lg rounded-xl bg-surface-container/60 backdrop-blur-xl shadow-lg flex flex-col justify-between"
          >
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {t.quote}
            </p>
            <div className="mt-space-lg flex items-center gap-space-sm pt-space-md">
              <div
                className={`w-10 h-10 rounded-full ${t.avatarBg} ${t.avatarText} font-bold flex items-center justify-center font-label-badge text-label-badge`}
              >
                {t.initials}
              </div>
              <div>
                <h4 className="font-headline-sm text-sm font-bold text-on-surface">
                  {t.name}
                </h4>
                <p className="font-body-sm text-xs text-on-surface-variant">
                  {t.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
