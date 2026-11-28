# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Four audiences, all confirmed by the owner, in rough order of conversion value:

- **Consulting and freelance clients** (engineering leads, CTOs, founders) deciding whether to book a call about cloud, DevOps, SRE, FinOps or AI infrastructure.
- **Hiring managers and recruiters** scanning for senior Cloud/SRE credibility: roles, outcomes, certifications.
- **Learners** (AI Engineers, cloud practitioners, CKA/CKS/CKAD candidates) arriving to find Aicademy, the CLI, YouTube and writing.
- **Peers in the dev community** reading writing, uses, now, changelog; following or subscribing.

Most arrive on mobile from a LinkedIn or YouTube link and give the site seconds. Desktop visitors are the ones who read in depth or book.

## Product Purpose

kamal.sh is Kamal Kumar's personal site: a fast, minimal, skimmable web application (not a marketing site) that proves credibility and routes each visitor to the next action (book, contact, resume, Aicademy, subscribe). Success is a visitor who understands who Kamal is in one screen and takes one of those actions.

## Positioning

A working engineer who builds and teaches in public, with receipts: published costs, architecture, security posture, status and postmortems about the site itself, plus real products (Aicademy, Aicademy CLI, spch). A neighbouring personal site cannot truthfully copy that transparency or the 600+ students and $1.4M+ cloud savings.

## Operating Context

SvelteKit 5 + Tailwind v4 on Cloudflare Workers, prerendered wherever possible. Content is static typed data in `src/lib/content`; blog and YouTube content sync by script. Contact form via Mailjet; booking via cal.com. Built and maintained almost entirely by AI agents across sessions, so rules live in CLAUDE.md and `docs/`.

## Capabilities and Constraints

Routes: Home, Work, Architecture, Building (+ product detail), Writing, About, Testimonials, Contact, Newsletter, Now, Uses, Changelog, Status, Security, Costs, Postmortems, Resume (print/raw/json/md). Command palette, light/dark theme with manual toggle. Hard constraints from CLAUDE.md: no database, no hover scale or position shift, native-first dependencies, copy only in typed content modules, layouts robust to data changes, strict TypeScript, mobile and desktop judged independently, prerender everything possible.

## Brand Commitments

Name "Kamal Kumar", domain kamal.sh, title "Builder, Cloud & DevOps Engineer", first-person voice ("I build practical, hands-on tools and teach the way I wish I had been taught"). Fraunces and Switzer self-hosted fonts exist but visual identity is open to replacement (owner chose a full redesign). Copy rules to keep: no tracked-out ALL-CAPS eyebrows, no middle-dot meta strings, no trailing arrows glyphs in copy.

## Evidence on Hand

Real: portrait (`static/images/portrait.jpg`), 16:9 product and case-study images in light and dark (`static/images/products`, `static/images/case-studies`), experience, certifications, testimonials, stats, writing and YouTube sync. Do not invent customers, metrics or testimonials.

## Product Principles

1. One screen to understand who Kamal is and what to do next.
2. Prove it with real artifacts (products, numbers, transparency pages), never decoration.
3. Mobile is the primary reading surface; desktop is a deliberate second design, not a stretched phone.
4. Every page degrades gracefully when content changes length or assets are missing.
5. Fast and static first; motion and chrome never block reading.

## Accessibility & Inclusion

WCAG AA contrast minimum, visible focus, reduced-motion respected, keyboard operable (including command palette), light and dark as equal modes.
