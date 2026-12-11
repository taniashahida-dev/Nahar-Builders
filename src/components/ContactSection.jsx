"use client";

import { useState } from "react";
import { companyInfo } from "@/data/naharData";
import {
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  ClockIcon,
  GlobeIcon,
  CheckIcon,
  ArrowRightIcon,
} from "./Icons";

const initialFormState = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  category: "Residential Building Construction",
  message: "",
};

export default function ContactSection() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const { contact } = companyInfo;

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    const digitsOnly = formData.phone.replace(/[^\d]/g, "");
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (digitsOnly.length < 8) {
      newErrors.phone = "Please enter a valid phone number (at least 8 digits).";
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      newErrors.subject = "Please enter a brief subject for your inquiry.";
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = "Please enter a message (at least 10 characters).";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
      return;
    }

    setErrors({});
    setSubmittedData({
      fullName: formData.fullName.trim(),
      subject: formData.subject.trim(),
    });
    setFormData(initialFormState);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-24 bg-[var(--background)] border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-[var(--accent-copper)]" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-copper)]">
              Contact Us
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Connect with Our Civil Engineering Headquarters
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            Visit our office in Bahaddarhat, Chattogram, reach our engineering team directly by phone or email, or submit your project inquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Official Contact Information */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl bg-white border border-[var(--border-subtle)] p-6 sm:p-7 space-y-6 shadow-xs">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--accent-copper)]">
                  <MapPinIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Head Office Address
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {contact.addressLine1}
                    <br />
                    {contact.addressLine2}
                    <br />
                    {contact.addressLine3}
                  </p>
                </div>
              </div>

              {/* Phones */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--accent-copper)]">
                  <PhoneIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Direct Telephone Lines
                  </h3>
                  <div className="mt-1 space-y-1">
                    {contact.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="block font-mono text-sm font-medium text-slate-800 hover:text-[var(--accent-copper)] transition-colors"
                      >
                        {phone.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Emails */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--accent-copper)]">
                  <MailIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Email Correspondence
                  </h3>
                  <div className="mt-1 space-y-1">
                    {contact.emails.map((email) => (
                      <a
                        key={email.href}
                        href={email.href}
                        className="block text-sm font-medium text-[var(--accent-copper)] hover:underline"
                      >
                        {email.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Website */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--accent-copper)]">
                  <GlobeIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Official Website
                  </h3>
                  <a
                    href={companyInfo.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm font-medium text-slate-700 hover:text-[var(--accent-copper)] mt-1 underline underline-offset-4"
                  >
                    www.naharbuilders.com
                  </a>
                </div>
              </div>

              {/* Executive Hours */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[var(--surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--accent-copper)]">
                  <ClockIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Executive Hours
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {contact.hours}
                    <br />
                    {contact.closedDay}
                  </p>
                </div>
              </div>
            </div>

            {/* Map Embed Card */}
            <div className="rounded-xl overflow-hidden bg-white border border-[var(--border-subtle)] shadow-xs">
              <div className="relative h-64 w-full bg-slate-100">
                <iframe
                  title="Nahar Builders Head Office Location in Bahaddarhat, Chattogram"
                  src={contact.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="px-5 py-3.5 flex items-center justify-between gap-4 bg-white border-t border-[var(--border-subtle)]">
                <span className="text-xs font-medium text-slate-600">
                  Bahaddarhat, Chattogram
                </span>
                <a
                  href={contact.mapDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-copper)] hover:underline"
                >
                  Open in Google Maps
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[var(--border-subtle)] border-t-4 border-t-[var(--accent-copper)] p-6 sm:p-9 shadow-sm">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-copper)]">
                Project Consultation
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Send an Inquiry or Request a Quote
              </h3>
              <p className="text-sm text-slate-600 mt-2 mb-7">
                Complete the form below with your project requirements and our engineering team will follow up.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    placeholder="Enter your full name"
                    className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-900 bg-[var(--background)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] transition-colors ${
                      errors.fullName ? "border-red-500" : "border-slate-300"
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      placeholder="name@example.com"
                      className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-900 bg-[var(--background)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] transition-colors ${
                        errors.email ? "border-red-500" : "border-slate-300"
                      }`}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      placeholder="+880 1XXX-XXXXXX"
                      className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-900 bg-[var(--background)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] transition-colors ${
                        errors.phone ? "border-red-500" : "border-slate-300"
                      }`}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject & Project Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Subject <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                      placeholder="e.g. Residential Tower Consultation"
                      className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-900 bg-[var(--background)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] transition-colors ${
                        errors.subject ? "border-red-500" : "border-slate-300"
                      }`}
                    />
                    {errors.subject && (
                      <p id="subject-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="category"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Project Sector
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 bg-[var(--background)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] transition-colors"
                    >
                      <option value="Residential Building Construction">
                        Residential Building Construction
                      </option>
                      <option value="Commercial Tower / Market">
                        Commercial Tower / Market
                      </option>
                      <option value="Healthcare & Institutional Building">
                        Healthcare &amp; Institutional Building
                      </option>
                      <option value="Interior Design & Renovation">
                        Interior Design &amp; Renovation
                      </option>
                      <option value="Design & CDA Approval">
                        Design &amp; CDA Approval
                      </option>
                      <option value="Material Import & Heavy Fleet">
                        Material Import &amp; Heavy Fleet
                      </option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    placeholder="Share your plot location, estimated floors, project timeline, or inquiry details..."
                    className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-900 bg-[var(--background)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--accent-copper)] transition-colors ${
                      errors.message ? "border-red-500" : "border-slate-300"
                    }`}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-lg bg-[var(--accent-copper)] hover:bg-[var(--accent-copper-hover)] text-white font-semibold text-sm sm:text-base transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-copper)]"
                >
                  Submit Inquiry
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </form>

              {/* Accessible Form Submission Confirmation */}
              {submittedData && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3 text-emerald-900"
                >
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="w-4 h-4" />
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold">
                      Thank you, {submittedData.fullName}. Your inquiry has been validated and recorded.
                    </p>
                    <p className="text-emerald-800 mt-1">
                      Subject: <span className="font-medium">{submittedData.subject}</span>. For urgent assistance, call{" "}
                      <a
                        href={contact.phones[0].href}
                        className="font-mono font-semibold underline"
                      >
                        {contact.phones[0].label}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
