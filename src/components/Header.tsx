"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";

const navItems = [
  { label: "Solutions", href: "#", current: true },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Methodology", href: "#methodology" },
  { label: "ROI Calculator", href: "#growth-estimator" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-dim/85 backdrop-blur-xl border-b border-outline-variant/20 shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-colors duration-200">
      <div className="h-20 w-full max-w-[1440px] mx-auto px-4 sm:px-margin md:px-margin-tablet lg:px-margin-desktop flex items-center justify-between gap-2 sm:gap-space-md">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-space-md xl:gap-space-lg min-w-0">
          <Link href="#" className="flex items-center gap-2 sm:gap-space-sm group shrink-0">
            <Image
              src="https://lh3.googleusercontent.com/aida/AEtjO1WMxT1KstKZ7LhboezzjQr6caHaJMMdnHtyi-to-8ha6upXg5GeMlvv8mo7js0sVijV-OkQBcyUqPonwSGwGONbD2Diniw91456Gl7ncbPYJatQsCGXN9HE5duufZHF2nHVHXrof9aLA4v5VllDJs13YRl8bcjkdctXhQgfSE4H35stQ8wqgiOQyxUdEZN2xwEX2pkv4b6rLBSNUMtcTMBxQejhwctPjpY1wsli7XY5"
              alt="HQ Marketing Solutions Brand Mark"
              width={32}
              height={32}
              className="h-7 w-auto sm:h-8 object-contain shrink-0"
              unoptimized
            />
            <span className="font-headline-sm text-base sm:text-lg xl:text-headline-sm text-on-surface tracking-tight group-hover:text-primary transition-colors font-bold truncate">
              <span className="inline sm:hidden">HQ Marketing</span>
              <span className="hidden sm:inline">HQ Marketing Solutions</span>
            </span>
          </Link>

          {/* Desktop Navigation Pill (xl and up) */}
          <nav
            aria-label="Desktop navigation"
            className="hidden xl:flex items-center gap-space-xs p-space-xs rounded-full bg-surface-container-lowest/60 border border-outline-variant/30 backdrop-blur-md"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                className={`px-space-md py-space-xs rounded-full transition-all font-body-sm text-body-sm ${
                  item.current
                    ? "bg-surface-container text-primary font-semibold shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors font-medium"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right CTA Actions & Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:gap-space-sm shrink-0">
          {/* Segmented Light / Dark Toggle Switch */}
          <div
            className="flex items-center p-0.5 rounded-full bg-surface-container border border-outline-variant/40 shadow-sm"
            role="radiogroup"
            aria-label="Theme toggle"
          >
            <button
              type="button"
              role="radio"
              aria-checked={theme === "light"}
              onClick={() => setTheme("light")}
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                theme === "light"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60"
              }`}
              title="Switch to Light Mode"
            >
              <span className="material-symbols-outlined text-[15px] sm:text-[16px] text-amber-500">
                wb_sunny
              </span>
              <span className="hidden md:inline">Light</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={theme === "dark"}
              onClick={() => setTheme("dark")}
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                theme === "dark"
                  ? "bg-primary-container text-on-primary shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60"
              }`}
              title="Switch to Dark Mode"
            >
              <span className="material-symbols-outlined text-[15px] sm:text-[16px] text-amber-300">
                dark_mode
              </span>
              <span className="hidden md:inline">Dark</span>
            </button>
          </div>

          {/* Schedule Audit CTA (hidden on medium & smaller screens) */}
          <a
            href="#growth-estimator"
            className="hidden lg:inline-flex items-center justify-center px-space-md py-space-sm rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high border border-outline-variant/30 font-body-sm text-body-sm font-medium transition-all shadow-sm"
          >
            Schedule Audit
          </a>

          {/* Book Strategy Call CTA */}
          <a
            href="#growth-estimator"
            className="hidden sm:inline-flex items-center justify-center px-3.5 sm:px-space-lg py-2 sm:py-space-sm rounded-full bg-primary-container text-on-primary font-body-sm text-xs sm:text-body-sm font-semibold hover:bg-primary hover:text-on-primary-fixed shadow-[0_0_24px_rgba(124,58,237,0.35)] transition-all whitespace-nowrap"
          >
            Book Strategy Call
          </a>

          {/* Profile Icon (desktop) */}
          <div className="hidden 2xl:flex w-8 h-8 rounded-full bg-primary-container/20 border border-primary/30 items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-[18px]">person</span>
          </div>

          {/* Mobile Hamburger Menu Button (visible on < xl) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-container border border-outline-variant/40 flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors focus:outline-none"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation (Slide-Down Overlay) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="xl:hidden fixed inset-x-0 top-20 bottom-0 bg-surface/95 backdrop-blur-2xl border-b border-outline-variant/30 overflow-y-auto flex flex-col justify-between p-6 z-40 transition-all duration-300 animate-in fade-in slide-in-from-top-4"
        >
          {/* Nav links list */}
          <nav className="flex flex-col gap-2 pt-2">
            <span className="font-label-code text-label-code uppercase tracking-wider text-outline px-4 pb-2">
              Navigation
            </span>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-semibold transition-all ${
                  item.current
                    ? "bg-surface-container text-primary shadow-sm"
                    : "text-on-surface hover:bg-surface-container-high/60"
                }`}
              >
                <span>{item.label}</span>
                <span className="material-symbols-outlined text-[18px] text-outline">
                  chevron_right
                </span>
              </a>
            ))}
          </nav>

          {/* Bottom Actions inside Mobile Drawer */}
          <div className="flex flex-col gap-3 pt-6 border-t border-outline-variant/30">
            <a
              href="#growth-estimator"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3.5 rounded-full bg-primary-container text-on-primary font-body-md text-sm font-semibold hover:bg-primary shadow-[0_0_24px_rgba(124,58,237,0.4)] transition-all"
            >
              Book Strategy Call
            </a>
            <a
              href="#growth-estimator"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high border border-outline-variant/30 font-body-sm text-sm font-medium transition-all"
            >
              Schedule Audit
            </a>
            <p className="text-center text-xs text-on-surface-variant font-label-code pt-2">
              Confidential consultation protected by NDA.
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
