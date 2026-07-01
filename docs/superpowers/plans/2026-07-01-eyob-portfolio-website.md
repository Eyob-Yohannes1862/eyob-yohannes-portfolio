# Eyob Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete production-ready Next.js portfolio website for Eyob Yohannes from the uploaded brief.

**Architecture:** Use a fresh Next.js App Router project with structured content modules, a central `config/site.ts`, reusable section components, static metadata, and copied public assets. The existing portfolio package is used only as a source for screenshots and supporting project evidence.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS, React server components, small client components for navigation, gallery modal, project filtering, contact form, and dark-mode toggle.

---

### Task 1: Project Foundation

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.mjs`, `tailwind.config.ts`, `postcss.config.mjs`, `app/globals.css`, `app/layout.tsx`

- [ ] Add the Next.js configuration, shared metadata shell, Tailwind theme, global styles, and scripts for `dev`, `build`, `lint`, and `typecheck`.

### Task 2: Assets

**Files:**
- Copy into: `public/resume/Eyob_Yohannes_Data_Analyst_Resume.pdf`
- Copy into: `public/images/eyob-yohannes-profile.jpg`
- Copy into: `public/project-images/*`

- [ ] Copy the resume and profile photo from the local Windows sources into public website paths.
- [ ] Copy dashboard screenshots, model diagrams, and chart images from the existing package into route-safe public asset names.

### Task 3: Content Model

**Files:**
- Create: `config/site.ts`
- Create: `content/projects.ts`, `content/services.ts`, `content/experience.ts`, `content/certifications.ts`, `content/insights.ts`, `content/skills.ts`

- [ ] Encode personal details, links, projects, services, experience, skills, credentials, and insight stubs in reusable TypeScript objects.
- [ ] Keep synthetic-data notes, findings, recommendations, limitations, and repository links explicit.

### Task 4: Components

**Files:**
- Create: `components/navigation.tsx`, `components/footer.tsx`, `components/hero.tsx`, `components/project-card.tsx`, `components/dashboard-gallery.tsx`, `components/contact-form.tsx`, `components/*`

- [ ] Build the shared UI components for navigation, project cards, galleries, CTAs, timelines, skills, services, credentials, and forms.
- [ ] Add accessible labels, keyboard-friendly interactions, and responsive behavior.

### Task 5: Routes

**Files:**
- Create: `app/page.tsx`, `app/projects/page.tsx`, project detail pages, `app/services/page.tsx`, `app/about/page.tsx`, `app/insights/page.tsx`, `app/resume/page.tsx`, `app/contact/page.tsx`
- Create: `app/sitemap.ts`, `app/robots.ts`

- [ ] Implement all required routes with unique metadata, semantic structure, and clear page-level conversion paths.
- [ ] Add project-specific structured data and canonical metadata.

### Task 6: Verification

**Files:**
- Create: `.env.example`, `README.md`, `PORTFOLIO_QA_REPORT.md`

- [ ] Install dependencies, run typecheck and production build.
- [ ] Verify no local Windows paths appear in production source.
- [ ] Verify valid links, public resume/photo paths, synthetic labels, project findings, recommendations, limitations, legal safeguards, and responsive layout.
