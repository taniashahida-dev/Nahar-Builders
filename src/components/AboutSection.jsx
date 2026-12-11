import Image from "next/image";
import { companyInfo } from "@/data/naharData";

export default function AboutSection() {
  const { leadership } = companyInfo;

  return (
    <section id="about" className="py-20 lg:py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Company Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[var(--border-subtle)] shadow-lg bg-white">
              <Image
                src="/images/about-us.png"
                alt="Nahar Builders engineering and architectural operations in Chattogram"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2">
              <span className="h-px w-8 bg-[var(--accent-copper)]" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-copper)]">
                About Nahar Builders
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              Engineering Trust &amp; Shaping Skylines Across Chattogram
            </h2>

            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              {companyInfo.overview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <span className="px-3.5 py-1.5 rounded-md bg-white border border-[var(--border-subtle)] text-xs font-medium text-slate-700">
                Headquartered in Bahaddarhat, Chattogram
              </span>
              <span className="px-3.5 py-1.5 rounded-md bg-white border border-[var(--border-subtle)] text-xs font-medium text-slate-700">
                Residential, Commercial &amp; Healthcare
              </span>
              <span className="px-3.5 py-1.5 rounded-md bg-white border border-[var(--border-subtle)] text-xs font-medium text-slate-700">
                National Infrastructure Sub-Contracting
              </span>
            </div>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <div className="rounded-xl bg-white p-8 border border-[var(--border-subtle)] border-t-4 border-t-[var(--accent-copper)] shadow-sm">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-copper)] font-semibold">
              Our Philosophy
            </span>
            <h3 className="font-display text-2xl font-bold text-slate-900 mt-2 mb-3">
              Our Mission
            </h3>
            <p className="text-slate-600 leading-relaxed">{companyInfo.mission}</p>
          </div>

          <div className="rounded-xl bg-white p-8 border border-[var(--border-subtle)] border-t-4 border-t-slate-900 shadow-sm">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 font-semibold">
              Our Ambition
            </span>
            <h3 className="font-display text-2xl font-bold text-slate-900 mt-2 mb-3">
              Our Vision
            </h3>
            <p className="text-slate-600 leading-relaxed">{companyInfo.vision}</p>
          </div>
        </div>

        {/* Executive Leadership Message */}
        <div className="mt-16 rounded-2xl bg-[var(--slate-deep)] text-white p-6 sm:p-10 lg:p-12 border border-slate-800 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="relative w-56 h-68 sm:w-64 sm:h-76 rounded-xl overflow-hidden border-2 border-[var(--accent-copper)]/60 shadow-lg bg-[var(--slate-panel)]">
                <Image
                  src={leadership.image}
                  alt={`${leadership.name}, ${leadership.role} of Nahar Builders`}
                  fill
                  sizes="260px"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-4">
                <h3 className="font-display text-xl font-bold text-white">
                  {leadership.name}
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-amber-300 mt-1">
                  {leadership.credentials}
                </p>
                <p className="text-sm text-slate-300 mt-0.5">{leadership.role}</p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-amber-300">
                Executive Leadership Message
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Commitment to Structural Integrity &amp; Community Trust
              </h3>
              <div className="space-y-4 text-slate-300 text-base leading-relaxed">
                {leadership.quotes.map((quote, idx) => (
                  <blockquote key={idx} className="border-l-2 border-[var(--accent-copper)] pl-4">
                    &ldquo;{quote}&rdquo;
                  </blockquote>
                ))}
              </div>
              <div className="pt-2 font-display text-sm font-semibold text-white">
                — {leadership.name}, {leadership.role}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
