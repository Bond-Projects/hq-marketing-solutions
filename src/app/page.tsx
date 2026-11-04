import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import GrowthMatrix from "@/components/GrowthMatrix";
import RoiCalculator from "@/components/RoiCalculator";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import Methodology from "@/components/Methodology";
import PreFooterCta from "@/components/PreFooterCta";
import Footer from "@/components/Footer";
import ThemeToggleFloat from "@/components/ThemeToggleFloat";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header />
      <main className="w-full pt-20 bg-surface flex-1">
        <div className="flex flex-col w-full">
          {/* Top Ambient Glow Field */}
          <div className="relative w-full overflow-hidden">
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary-container/20 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute top-96 -left-48 w-[500px] h-[500px] bg-secondary-container/15 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-80 -right-48 w-[450px] h-[450px] bg-tertiary-container/15 rounded-full blur-[130px] pointer-events-none" />

            {/* 1. HERO SECTION */}
            <Hero />

            {/* 2. METRICS & AUTHORITY TICKER */}
            <Metrics />

            {/* 3. CORE SOLUTIONS MATRIX (4-PILLAR GRID) */}
            <GrowthMatrix />

            {/* 4. INTERACTIVE ROI / GROWTH ESTIMATOR WIDGET */}
            <RoiCalculator />

            {/* 5. FEATURED CASE STUDIES & PROOF GALLERY */}
            <CaseStudies />

            {/* 6. CLIENT TESTIMONIALS / WALL OF TRUST */}
            <Testimonials />

            {/* 7. THE HQ METHODOLOGY (4-STEP ROADMAP) */}
            <Methodology />

            {/* 8. HIGH-CONVERTING PRE-FOOTER CTA BANNER */}
            <PreFooterCta />
          </div>
        </div>
      </main>
      <Footer />
      {/* Floating Theme Switcher for quick access while browsing */}
      <ThemeToggleFloat />
    </div>
  );
}
