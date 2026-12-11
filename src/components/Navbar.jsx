"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { MenuIcon, CloseIcon, PhoneIcon } from "./Icons";
import { companyInfo } from "@/data/naharData";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Strengths", href: "#strengths" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[var(--border-subtle)] shadow-sm"
          : "bg-[#0b1322]/85 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between h-20"
        >
          {/* Brand Identity */}
          <a
            href="#home"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-copper)] rounded-md p-1"
          >
            <div className="relative h-10 w-10 sm:h-11 sm:w-11 rounded-md overflow-hidden bg-white p-1 border border-slate-200/80 shrink-0 flex items-center justify-center">
              <Image
                src="/images/logo-dark.png"
                alt="Nahar Builders emblem"
                width={44}
                height={44}
                className="object-contain w-full h-full"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-display text-lg sm:text-xl font-bold tracking-tight ${
                  scrolled ? "text-slate-900" : "text-white"
                }`}
              >
                NAHAR BUILDERS
              </span>
              <span
                className={`font-mono text-[10px] tracking-[0.2em] uppercase mt-1 ${
                  scrolled ? "text-[var(--accent-copper)]" : "text-amber-400"
                }`}
              >
                Engineering &amp; Real Estate
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-[var(--accent-copper)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-copper)] rounded px-1 py-0.5 ${
                    scrolled ? "text-slate-700" : "text-slate-200"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={companyInfo.contact.phones[0].href}
              className={`hidden xl:inline-flex items-center gap-1.5 font-mono text-xs transition-colors ${
                scrolled
                  ? "text-slate-600 hover:text-slate-900"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[var(--accent-copper)]" />
              {companyInfo.contact.phones[0].label}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[var(--accent-copper)] hover:bg-[var(--accent-copper-hover)] rounded-md transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-copper)]"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2 rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-copper)] ${
              scrolled
                ? "text-slate-800 border-slate-300 hover:bg-slate-100"
                : "text-white border-white/20 hover:bg-white/10"
            }`}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white border-t border-[var(--border-subtle)] shadow-xl"
        >
          <div className="px-4 py-5 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-md text-base font-medium text-slate-800 hover:bg-[var(--surface-muted)] hover:text-[var(--accent-copper)] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-col gap-2">
              <a
                href={companyInfo.contact.phones[0].href}
                className="flex items-center gap-2 px-3 py-2 text-sm font-mono text-slate-700"
              >
                <PhoneIcon className="w-4 h-4 text-[var(--accent-copper)]" />
                {companyInfo.contact.phones[0].label}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center px-5 py-3 text-sm font-semibold text-white bg-[var(--accent-copper)] hover:bg-[var(--accent-copper-hover)] rounded-md transition-colors"
              >
                Request Consultation
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
