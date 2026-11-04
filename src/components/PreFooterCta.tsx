"use client";

export default function PreFooterCta() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl">
      <div className="relative p-space-xl md:p-16 rounded-3xl bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-lowest backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-space-xl">
        {/* Ambient glow */}
        <div className="absolute -top-32 -right-32 w-[480px] h-[480px] bg-primary-container/30 rounded-full blur-[100px] pointer-events-none" />

        {/* Text block */}
        <div className="max-w-2xl flex flex-col gap-space-md z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/20 text-primary w-fit">
            <span className="material-symbols-outlined text-[18px]">verified</span>
            <span className="font-label-code text-label-code uppercase tracking-wider font-semibold">
              Strategy • Creativity • Results
            </span>
          </div>
          <h2 className="font-display-hero text-headline-lg md:text-display-hero text-on-surface font-extrabold tracking-tight leading-none">
            Ready to Outpace Your Competition in 2025?
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Book your private 45-minute growth diagnosis. We will analyze your
            funnel, uncover leakages, and outline a custom 90-day execution
            roadmap tailored to your balance sheet.
          </p>
          <div className="flex flex-wrap items-center gap-space-md pt-2">
            {[
              "Zero-obligation analysis",
              "Direct access to Senior Partners",
              "100% NDA Protection",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-on-surface font-label-badge text-label-badge"
              >
                <span className="material-symbols-outlined text-tertiary text-[18px]">
                  check_circle
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="w-full lg:w-auto shrink-0 z-10 flex flex-col items-center sm:items-start gap-space-md">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              alert("Redirecting to executive calendar slot picker...");
            }}
            className="w-full sm:w-auto text-center px-space-xl py-5 rounded-full bg-primary-container text-on-primary font-headline-sm text-base font-bold shadow-[0_0_36px_rgba(124,58,237,0.5)] hover:shadow-[0_0_50px_rgba(124,58,237,0.8)] hover:bg-primary transition-all flex items-center justify-center gap-space-sm"
          >
            <span className="material-symbols-outlined text-[20px]">calendar_month</span>
            <span>Reserve 45-Min Growth Diagnosis</span>
          </a>
          <span className="font-label-code text-label-code text-outline text-center w-full">
            Typical executive response within 2 hours.
          </span>
        </div>
      </div>
    </section>
  );
}
