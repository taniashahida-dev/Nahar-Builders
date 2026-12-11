# Nahar Builders — Corporate Website Redesign

A modern, responsive corporate website for **Nahar Builders** (Chattogram, Bangladesh), built with Next.js (App Router) and Tailwind CSS using verified company information, portfolio records, credentials, and visual assets from the official website.

---

## Project & Submission Details
- **Project Name:** Nahar Builders Corporate Website Redesign
- **Student Name:** `[Insert Student Name]`
- **Student ID:** `[Insert Student ID]`
- **GitHub Repository URL:** `[Insert GitHub Repository URL]`
- **Live Website URL:** `[Insert Deployed Live URL]`

---

## Technologies Used
- **Framework:** Next.js `16.5.1` (App Router)
- **UI Library:** React `19.3.1`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Typography:** Google Fonts self-hosted via `next/font/google` (`Outfit`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Media Optimization:** Built-in `next/image` with responsive `sizes`
- **Linting:** ESLint `^10` with `eslint-config-next`

---

## Main Features
1. **Editorial Architectural Hero (`Hero.jsx`):** Deep midnight-slate hero with subtle architectural blueprint grid lines, verified DSCC Trade License badge (`TRAD/DSCC/011158/2020`), dual primary CTAs (`Explore Projects`, `Contact Us`), core capabilities strip, and an interactive 4-slide landmark spotlight switcher.
2. **Company Overview & Executive Leadership (`AboutSection.jsx`):** Verified company introduction, Mission & Vision cards, and Executive Message from **Engr. Md. Jashim Uddin** (*B.Sc. in Civil (CET), FIEB — Chairman & Managing Director*).
3. **Services & Engineering Capabilities (`ServicesSection.jsx`):** Detailed 6-service engineering grid, Material Import & Supply Chain showcase (High-Speed Elevators, Centralized HVAC, Stone Chips & Tiles, Certified Steel & Cement), Public vs. Private sector capabilities, and a 4-stage execution workflow.
4. **Filterable Portfolio & Project Detail Modal (`ProjectsSection.jsx`):** Features all **12 verified projects** (Completed, Ongoing, and Mega-Infrastructure), a flagship engineering spotlight for the 19-storied **Nahar Specialized Hospital**, interactive status filters, consistent `4:3` imagery, and an accessible modal popup displaying structural specifications.
5. **Why Choose Us, Credentials & Owned Fleet (`StrengthsSection.jsx`):** Six verifiable trust pillars paired with a tabbed **Governance & Assets Explorer** displaying verified accreditation records (with direct verification links to `naharbuilders.com/certificates`) and an interactive lightbox for the owned heavy machinery fleet.
6. **Contact & Consultation Form (`ContactSection.jsx`):** Verified Bahaddarhat Head Office address, clickable phone (`tel:`) and email (`mailto:`) links, official website link, executive hours, embedded Google Map, and a client-side validated inquiry form (Full Name, Email Address, Phone Number, Subject, Project Sector, and Message).
7. **Responsive & Accessible UX (`Navbar.jsx`, `Footer.jsx`):** Sticky scroll-aware navigation, mobile menu drawer, keyboard `Escape` modal dismissal, semantic HTML5 landmarks, and verified `alt` descriptions.

---

## Project Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Lint and create a production build:**
   ```bash
   npm run lint
   npm run build
   npm run start
   ```

---

## Design Decisions
- **Original Visual Identity:** Rather than cloning the original site's cream-and-gold theme, this redesign introduces a **Deep Architectural Slate (`#0B1322`), Warm Alabaster (`#F8F7F4`), and Burnished Copper (`#C25E28`)** palette that communicates civil engineering precision and institutional trust.
- **Typography Hierarchy:** Geometric display headings (`Outfit`), legible body copy (`Plus Jakarta Sans`), and technical monospace labels (`JetBrains Mono`) for floor counts, trade license references, and engineering indices.
- **Unified Scannable Flow:** Consolidates fragmented multi-page information into a structured single-page experience with instant anchor navigation and rich modals for deep project/credential inspection.
- **Asset Integrity:** Fixes broken asset references from the original site (such as the missing `nahar_hospital.jpg` on the hospital page) by hosting verified official assets locally under `public/images/`.

---

## Content Research & Official Sources
See [CONTENT_RESEARCH.md](./CONTENT_RESEARCH.md) for full research notes and source breakdown.

- **Primary Official Website:** [https://www.naharbuilders.com/](https://www.naharbuilders.com/)
- **Official Pages Referenced:** `/`, `/about`, `/certificates`, `/services`, `/equipment`, `/projects`, `/hospital`, `/contact`
- **Visual Assets:** Official project photography, architectural renders, executive portrait, and fleet sheets sourced directly from `https://www.naharbuilders.com/img/` (official government/tax document scans are linked rather than re-hosted for privacy).
