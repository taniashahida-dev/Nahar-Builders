import Image from "next/image";
import { companyInfo } from "@/data/naharData";
import { MapPinIcon, PhoneIcon, MailIcon, GlobeIcon } from "./Icons";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects Portfolio", href: "#projects" },
  { label: "Why Choose Us", href: "#strengths" },
  { label: "Contact Us", href: "#contact" },
];

const serviceLinks = [
  "Residential Construction",
  "Commercial Complexes",
  "Interior Design & Finishing",
  "Renovation & Remodeling",
  "Project Planning & Supervision",
  "Design & CDA Approvals",
];

export default function Footer() {
  const { contact } = companyInfo;

  return (
    <footer className="bg-[var(--slate-deep)] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="relative h-11 w-11 rounded-md overflow-hidden bg-white p-1 shrink-0">
                <Image
                  src="/images/logo-dark.png"
                  alt="Nahar Builders Logo"
                  width={44}
                  height={44}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <span className="block font-display text-xl font-bold text-white tracking-tight">
                  NAHAR BUILDERS
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300">
                  Chattogram, Bangladesh
                </span>
              </div>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              A premier civil construction and real estate development company in Chattogram, Bangladesh—dedicated to structural integrity, BNBC safety compliance, and client trust.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 border border-white/10 font-mono text-xs text-slate-300">
              Trade License: {companyInfo.tradeLicense}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-amber-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Summary */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-slate-400 hover:text-amber-300 transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Head Office
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="w-4 h-4 text-[var(--accent-copper)] shrink-0 mt-1" />
                <span>{contact.fullAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="w-4 h-4 text-[var(--accent-copper)] shrink-0 mt-1" />
                <div className="space-y-0.5 font-mono text-xs">
                  {contact.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="block text-slate-300 hover:text-amber-300 transition-colors"
                    >
                      {phone.label}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MailIcon className="w-4 h-4 text-[var(--accent-copper)] shrink-0 mt-1" />
                <div className="space-y-0.5">
                  {contact.emails.map((email) => (
                    <a
                      key={email.href}
                      href={email.href}
                      className="block text-slate-300 hover:text-amber-300 transition-colors"
                    >
                      {email.label}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <GlobeIcon className="w-4 h-4 text-[var(--accent-copper)] shrink-0 mt-1" />
                <a
                  href={companyInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-amber-300 transition-colors"
                >
                  www.naharbuilders.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; 2026 Nahar Builders. All Rights Reserved.</p>
          <p>
            Official Source:{" "}
            <a
              href={companyInfo.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-amber-300 underline underline-offset-4"
            >
              naharbuilders.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
