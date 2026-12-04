# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: technical recruiters and hiring managers evaluating candidates for Software Engineer roles focused on Go and React. They arrive from a job application, LinkedIn, or a shared link, usually scanning several candidates in a short session, and need to decide quickly whether Eliott is worth contacting.

## Product Purpose

A personal, bilingual (English/Spanish) portfolio for Eliott Velarde, Software Engineer (Full Stack, Go & React), based in Lima, Peru.

Success means the visitor reaches out: an email to `contact@eliottvelarde.com` or a LinkedIn message about an interview or opportunity. Résumé downloads and project visits support that decision; they are not the goal by themselves.

## Positioning

A Go-first full-stack engineer who owns features end to end, from REST APIs on Go/Fiber and PostgreSQL to React interfaces, backed by shipped projects with public code, live demos, and architecture diagrams rather than claims alone. TypeScript and Python are secondary languages.

## Operating Context

- Single-page site presented as a Neovim editor: a README dashboard is the landing view, and each section is a file in the explorer (`experience.md`, `skills.md`, `contact.md`, one file per project) opened through the URL hash.
- Served at `/` (English) and `/es` (Spanish); both languages must carry the same facts.
- Recruiters typically use desktop browsers at common laptop and monitor widths; the site must also work on mobile.
- Downloadable résumés per language (`web/public/`), referenced from `content/contact.yaml`.

## Capabilities and Constraints

- Static Astro site, TypeScript, Tailwind CSS v4, framework-free client scripts; Bun as package manager.
- Portfolio facts live in `content/*.yaml`; interface copy lives in `web/src/i18n/ui.ts`.
- Project picker ("telescope") lists all projects with details, highlights, stacks, and architecture diagrams (Mermaid, rendered at build time).
- The future TUI and SSH experiences are no longer a goal (user decision, 2026-12-02). The `content/` separation still exists in the repo; whether to keep or simplify it is undecided.

## Brand Commitments

- Name: Eliott Velarde. Title: "Software Engineer" in both languages.
- The terminal / Neovim-inspired identity of the web interface is a binding commitment and must be preserved.
- Profile focus: Go and React first; TypeScript and Python as secondary.

## Evidence on Hand

- Experience: Métrica (Software Engineer, Aug 2026 – present), Meevent (Backend Engineer, Jan–Jul 2026), SimplyTechnologies (Frontend Engineer Intern, Jan 2024 – Dec 2025). Source: `content/experience.yaml`.
- Projects (`content/projects.yaml`):
  - Sentinel — GitHub, demo video, live status page.
  - IntelDigest — GitHub.
  - TenantInbox — GitHub, live web app.
  - Gym Buddy — GitHub.
- Résumés: `web/public/Eliott_Velarde_FullStack_Engineer_Resume.pdf` (en), `web/public/Eliott_Velarde_FullStack_Developer.pdf` (es).
- Contact: email, LinkedIn, GitHub (`content/contact.yaml`).
- Absent, do not fabricate: testimonials, client logos, metrics beyond those stated in project content, certifications.

## Product Principles

1. Contact is the destination: every section should make reaching out the obvious next step.
2. Prove, don't claim: real projects, code, and demos carry the credibility.
3. Fast to scan: a recruiter should grasp role, focus, and strongest work within seconds.
4. Go and React lead; everything else supports.
5. Both languages are first-class and factually identical.
