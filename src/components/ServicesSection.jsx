import {
  servicesList,
  supplyChainItems,
  sectorCapabilities,
  engineeringProcess,
} from "@/data/naharData";
import {
  BuildingIcon,
  LandmarkIcon,
  LayersIcon,
  WrenchIcon,
  ClipboardIcon,
  CompassIcon,
  CheckIcon,
  ArrowRightIcon,
} from "./Icons";

const iconMap = {
  building: BuildingIcon,
  landmark: LandmarkIcon,
  layers: LayersIcon,
  wrench: WrenchIcon,
  clipboard: ClipboardIcon,
  compass: CompassIcon,
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 lg:py-24 bg-white border-y border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-[var(--accent-copper)]" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-copper)]">
              What We Do
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Comprehensive Civil Engineering &amp; Development Services
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            From geotechnical soil evaluation and CDA approvals to multi-storied structural erection, interior finishing, and certified building material supply.
          </p>
        </div>

        {/* 6 Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((service) => {
            const IconComponent = iconMap[service.icon] || BuildingIcon;
            return (
              <article
                key={service.id}
                className="group flex flex-col rounded-xl bg-[var(--background)] border border-[var(--border-subtle)] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent-copper)]/60 hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-lg bg-slate-900 text-amber-300 flex items-center justify-center group-hover:bg-[var(--accent-copper)] group-hover:text-white transition-colors">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-slate-400">
                    {service.code} / {service.tag}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 mb-2.5">
                  {service.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {service.description}
                </p>

                <ul className="mt-auto space-y-2 pt-4 border-t border-[var(--border-subtle)]">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckIcon className="w-4 h-4 text-[var(--accent-copper)] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Material Import & Supply Chain */}
        <div className="mt-16 rounded-2xl bg-[var(--surface-muted)] border border-[var(--border-subtle)] p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-copper)]">
                Supply Chain &amp; Imports
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Material Import &amp; Certified Building Systems
              </h3>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Importing certified building components, MEP systems, and laboratory-tested structural materials for high-rise developments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {supplyChainItems.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-white p-6 border border-[var(--border-subtle)] shadow-xs"
              >
                <span className="inline-block px-2.5 py-0.5 rounded bg-amber-50 border border-amber-200/80 font-mono text-[11px] font-semibold text-[var(--accent-copper)] uppercase">
                  {item.tag}
                </span>
                <h4 className="font-display text-lg font-bold text-slate-900 mt-3 mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Public & Private Sector Engagement + 4-Step Delivery Process */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sectorCapabilities.map((sector) => (
            <div
              key={sector.title}
              className="rounded-xl bg-white p-7 sm:p-8 border border-[var(--border-subtle)] border-l-4 border-l-[var(--accent-copper)] shadow-xs"
            >
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-copper)]">
                {sector.tag}
              </span>
              <h3 className="font-display text-2xl font-bold text-slate-900 mt-1.5 mb-3">
                {sector.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {sector.description}
              </p>
            </div>
          ))}
        </div>

        {/* Engineering Delivery Process */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-copper)]">
                Execution Workflow
              </span>
              <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
                From Geotechnical Study to Turnkey Handover
              </h3>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-copper)] hover:text-[var(--accent-copper-hover)]"
            >
              Consult Our Engineers <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {engineeringProcess.map((item) => (
              <div
                key={item.step}
                className="relative rounded-xl bg-[var(--background)] border border-[var(--border-subtle)] p-6"
              >
                <span className="font-mono text-2xl font-bold text-[var(--accent-copper)]">
                  {item.step}
                </span>
                <h4 className="font-display text-lg font-bold text-slate-900 mt-2 mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
