"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  strengthsList,
  certificatesList,
  equipmentSheets,
  equipmentCapabilities,
  companyInfo,
} from "@/data/naharData";
import { ShieldCheckIcon, CloseIcon, ArrowRightIcon, CheckIcon } from "./Icons";

export default function StrengthsSection() {
  const [activeTab, setActiveTab] = useState("credentials");
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    if (lightboxItem) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxItem]);

  return (
    <section
      id="strengths"
      className="py-20 lg:py-24 bg-white border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-[var(--accent-copper)]" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-copper)]">
              Why Choose Us
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Verifiable Credentials, Owned Fleet &amp; Engineering Rigor
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            Every claim is backed by registered municipal &amp; engineering credentials, company-owned heavy machinery, and proven execution across Chattogram and Dhaka.
          </p>
        </div>

        {/* 6 Pillars of Trust */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {strengthsList.map((item) => (
            <div
              key={item.index}
              className="rounded-xl bg-[var(--background)] border border-[var(--border-subtle)] p-7 flex flex-col hover:border-[var(--accent-copper)]/60 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xl font-bold text-[var(--accent-copper)]">
                  {item.index}
                </span>
                <span className="px-2.5 py-1 rounded bg-white border border-[var(--border-subtle)] font-mono text-[11px] font-medium text-slate-700">
                  {item.subtitle}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Credentials & Heavy Fleet Explorer */}
        <div className="rounded-2xl bg-[var(--surface-muted)] border border-[var(--border-subtle)] p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-copper)]">
                Governance &amp; Assets
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Licenses, Certifications &amp; Machinery Fleet
              </h3>
            </div>

            <div
              className="inline-flex rounded-lg bg-white p-1 border border-[var(--border-subtle)] self-start"
              role="tablist"
              aria-label="Credentials and equipment tabs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "credentials"}
                onClick={() => setActiveTab("credentials")}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === "credentials"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Accreditation &amp; Licenses
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "fleet"}
                onClick={() => setActiveTab("fleet")}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === "fleet"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Owned Machinery Fleet
              </button>
            </div>
          </div>

          {activeTab === "credentials" ? (
            <div className="space-y-6">
              {/* Highlighted Trade License Banner */}
              <div className="rounded-xl bg-[var(--slate-deep)] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-slate-800">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
                    <ShieldCheckIcon className="w-4 h-4" />
                    Government Registered Enterprise
                  </div>
                  <h4 className="font-display text-2xl font-bold">
                    Official Municipal Trade License
                  </h4>
                  <p className="text-sm text-slate-300 max-w-xl">
                    {companyInfo.tradeLicenseNote}
                  </p>
                </div>

                <div className="rounded-lg bg-white/5 border border-white/15 px-6 py-4 shrink-0">
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-amber-300">
                    Reference Number
                  </span>
                  <span className="block font-mono text-xl sm:text-2xl font-bold text-white mt-1">
                    {companyInfo.tradeLicense}
                  </span>
                </div>
              </div>

              {/* 3 Clean Credential Cards (Linking to Official Portal instead of redistributing raw scans) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {certificatesList.map((cert) => (
                  <article
                    key={cert.id}
                    className="rounded-xl bg-white border border-[var(--border-subtle)] border-t-4 border-t-[var(--accent-copper)] p-6 flex flex-col shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                        <ShieldCheckIcon className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800">
                        <CheckIcon className="w-3 h-3" />
                        Verified Record
                      </span>
                    </div>

                    <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[var(--accent-copper)]">
                      {cert.tag}
                    </span>
                    <h4 className="font-display text-xl font-bold text-slate-900 mt-1">
                      {cert.title}
                    </h4>

                    <div className="mt-3 rounded-lg bg-[var(--background)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500">
                        Issuing Authority
                      </span>
                      <span className="block text-xs font-semibold text-slate-800 mt-0.5">
                        {cert.authority}
                      </span>
                      <span className="block font-mono text-xs text-[var(--accent-copper)] font-semibold mt-1">
                        {cert.reference}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 mt-4 mb-5 flex-1 leading-relaxed">
                      {cert.description}
                    </p>

                    <a
                      href={cert.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-md border border-slate-300 text-xs font-semibold text-slate-800 hover:border-[var(--accent-copper)] hover:text-[var(--accent-copper)] transition-colors"
                    >
                      Verify on Official Website
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {equipmentSheets.map((sheet) => (
                  <div
                    key={sheet.id}
                    className="rounded-xl bg-white border border-[var(--border-subtle)] overflow-hidden shadow-xs flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItem({
                          title: sheet.title,
                          subtitle: sheet.tag,
                          image: sheet.image,
                        })
                      }
                      className="relative h-72 w-full bg-slate-50 border-b border-[var(--border-subtle)] overflow-hidden group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-copper)]"
                    >
                      <Image
                        src={sheet.image}
                        alt={sheet.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                    <div className="p-5 flex items-center justify-between gap-4">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[var(--accent-copper)]">
                          {sheet.tag}
                        </span>
                        <h4 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                          {sheet.title}
                        </h4>
                        <p className="text-sm text-slate-600 mt-1">
                          {sheet.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {equipmentCapabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="rounded-xl bg-white p-5 border border-[var(--border-subtle)]"
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-copper)]">
                      {cap.tag}
                    </span>
                    <h4 className="font-display text-base font-bold text-slate-900 mt-1 mb-1.5">
                      {cap.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal for Fleet Sheet */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)]">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-copper)]">
                  {lightboxItem.subtitle}
                </span>
                <h3
                  id="lightbox-title"
                  className="font-display text-lg sm:text-xl font-bold text-slate-900"
                >
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightboxItem(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-700"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="relative h-[70vh] w-full bg-slate-50">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.title}
                fill
                sizes="90vw"
                className="object-contain p-4"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
