"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { projectsList } from "@/data/naharData";
import {
  MapPinIcon,
  ArrowRightIcon,
  CloseIcon,
  CheckIcon,
} from "./Icons";

const filterOptions = [
  { id: "all", label: "All Projects" },
  { id: "completed", label: "Completed" },
  { id: "ongoing", label: "Ongoing" },
  { id: "infrastructure", label: "Infrastructure" },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const hospitalProject = projectsList.find(
    (p) => p.id === "nahar-specialized-hospital"
  );

  const filteredProjects =
    activeFilter === "all"
      ? projectsList
      : projectsList.filter((project) => project.filterGroup === activeFilter);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const getBadgeStyle = (status) => {
    if (status === "Ongoing") {
      return "bg-[var(--accent-copper)] text-white";
    }
    if (status === "Infrastructure") {
      return "bg-slate-900 text-amber-300 border border-amber-400/30";
    }
    return "bg-emerald-900/90 text-emerald-100";
  };

  return (
    <section id="projects" className="py-20 lg:py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-[var(--accent-copper)]" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-copper)]">
                Our Portfolio
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Landmarks, Towers &amp; Infrastructure Developments
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3">
              Explore our verified portfolio of completed residential towers, hospitality complexes, ongoing commercial &amp; healthcare facilities, and national infrastructure sub-contracts.
            </p>
          </div>

          {/* Filter Buttons */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by status"
          >
            {filterOptions.map((option) => {
              const count =
                option.id === "all"
                  ? projectsList.length
                  : projectsList.filter((p) => p.filterGroup === option.id)
                      .length;
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-copper)] ${
                    isActive
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-white text-slate-700 border border-[var(--border-subtle)] hover:border-slate-400"
                  }`}
                >
                  {option.label}{" "}
                  <span
                    className={`ml-1 font-mono text-[11px] ${
                      isActive ? "text-amber-300" : "text-slate-400"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Healthcare Spotlight */}
        {hospitalProject && (
          <div className="mb-14 rounded-2xl overflow-hidden bg-[var(--slate-deep)] text-white border border-slate-800 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px]">
                <Image
                  src={hospitalProject.image}
                  alt={hospitalProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded bg-[var(--accent-copper)] text-white font-mono text-xs font-semibold uppercase tracking-wider">
                    Flagship Ongoing Landmark
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-amber-300 mb-3">
                    <span>19 FLOORS</span>
                    <span>•</span>
                    <span>DOUBLE BASEMENT (150+ VEHICLES)</span>
                    <span>•</span>
                    <span>CHATTOGRAM</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {hospitalProject.title}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                    {hospitalProject.fullDescription}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {hospitalProject.specs.slice(0, 4).map((spec) => (
                      <div
                        key={spec}
                        className="flex items-start gap-2 text-xs text-slate-200 bg-white/[0.04] border border-white/10 rounded-md p-3"
                      >
                        <CheckIcon className="w-4 h-4 text-[var(--accent-copper)] shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(hospitalProject)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent-copper)] hover:bg-[var(--accent-copper-hover)] text-white text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Inspect Full Engineering Specs
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                  <a
                    href="#contact"
                    className="text-sm font-medium text-amber-300 hover:text-amber-200 transition-colors"
                  >
                    Consult Engineering Team →
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-xl overflow-hidden bg-white border border-[var(--border-subtle)] shadow-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
            >
              {/* Consistent 4:3 Image Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.category} in ${project.location}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3.5 right-3.5">
                  <span
                    className={`px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider shadow-sm ${getBadgeStyle(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-copper)]">
                  {project.category}
                </span>

                <h3 className="font-display text-xl font-bold text-slate-900 mt-1.5 mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {project.shortDescription}
                </p>

                <div className="mt-auto pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <MapPinIcon className="w-3.5 h-3.5 text-[var(--accent-copper)] shrink-0" />
                    <span>{project.location}</span>
                    <span className="text-slate-300">•</span>
                    <span className="font-mono text-slate-800">{project.scale}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-[var(--accent-copper)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-copper)] rounded px-1.5 py-1"
                  >
                    View Details
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-[var(--border-subtle)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/95 text-slate-800 hover:bg-slate-100 border border-slate-200 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-copper)]"
            >
              <CloseIcon className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-slate-100">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                <span
                  className={`px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider ${getBadgeStyle(
                    selectedProject.status
                  )}`}
                >
                  {selectedProject.status}
                </span>
                <span className="px-3 py-1 rounded bg-slate-900/90 text-white font-mono text-xs">
                  {selectedProject.scale}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-copper)]">
                  {selectedProject.category} — {selectedProject.location}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-slate-600 text-base leading-relaxed">
                {selectedProject.fullDescription}
              </p>

              <div className="rounded-xl bg-[var(--background)] border border-[var(--border-subtle)] p-5">
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                  Verified Project Highlights &amp; Specifications
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckIcon className="w-4 h-4 text-[var(--accent-copper)] shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-md border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-[var(--accent-copper)] hover:bg-[var(--accent-copper-hover)] text-white text-sm font-semibold transition-colors"
                >
                  Inquire About Similar Project
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
