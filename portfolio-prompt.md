# Master Prompt — Existing Portfolio Redesign

## Role and objective
Act as a senior frontend engineer, creative web designer, and UI/UX specialist. Redesign my existing personal portfolio based on the attached reference image and `portfolio-blueprint.md`. This is a redesign, not a new website. Preserve existing content, functionality, routes, technology stack, SEO and business logic.

## Phase 1 — Audit
Before modifying files, inspect the existing codebase, framework, styling, dependencies, routes, components, personal information, projects, skills, experiences, contact links, and responsive behavior. Identify reusable components and prepare a concise implementation plan. Do not rebuild from scratch or migrate frameworks without approval.

## Phase 2 — Visual direction
Create a Playful Scrapbook Portfolio combining Notebook Aesthetic, Neo-Brutalism, Retro Pixel Typography and editorial layout. The site should feel like a personal creative journal. Closely follow the reference composition and hierarchy without copying its proprietary assets or personal information.

Use off-white ruled paper, grey outer grid, oversized pixel name, handwritten annotations, sticky notes, taped polaroids, doodle arrows and stars, torn-paper labels, folder-shaped project tabs, contrasting solid panels, intentional whitespace and controlled asymmetry. Do not merely add decorations to the existing layout.

### Design tokens
Paper #F5F4EF; Ink #191816; Grid #909090; Paper Line #DDDDD6; Yellow #F4C542; Blue #3155CE; Pink #ED5796; Green #169E70; Mint #B4DDCF; Orange #DC8559. Use solid colors and accessible contrast.

Typography: Jersey 10 or VT323 for display; Caveat or Patrick Hand for annotations; Space Grotesk or Inter for body; IBM Plex Mono for metadata. Maximum four font families. Keep long-form text readable.

## Section requirements
- Navigation: compact bar, small icons, yellow active tab, existing links, social links and contact CTA. Preserve navigation behavior.
- Hero: centered editorial composition, handwritten intro, large pixel name, hand-drawn outline, colorful sticky notes, existing title and introduction, real profile photos if available, contact CTA, doodles. Show availability only if supported by actual information.
- About: personal notebook entry, existing biography, taped polaroid photos, workspace photos if available, handwritten captions. Do not invent personal information.
- Skills: colorful torn-paper labels in yellow, green, pink and blue. Preserve actual skills.
- Projects: replace generic cards with folder-inspired editorial panels. Include folder tab, project number, existing date if available, title, description, technologies, actual screenshot, existing demo/repository links and CTA. Alternate solid ink, yellow, blue and green backgrounds. Desktop side-by-side; mobile stacked. Preserve detail pages and routes. Do not fabricate projects, dates, metrics, images or links.
- Experience: if present, notebook timeline with handwritten dates and paper labels; preserve information.
- Playground: if present, scrapbook collection of actual experiments and side projects.
- Contact: postcard or sticky-note composition; preserve all forms, email and social links.
- Footer: minimal, personal, existing copyright.

## Components
Adapt or create NotebookContainer, GridBackground, PixelHeading, StickyNote, PolaroidFrame, MaskingTape, HandDrawnArrow, DoodleSticker, TornPaperTag, FolderTab, ProjectShowcase, NavigationTab and ContactPostcard as appropriate. Follow existing conventions and avoid unnecessary abstraction.

## Motion and responsive behavior
Add subtle pixel text entrance, sticker pop-in, floating decorations, polaroid rotation on hover, torn-paper hover, folder tab movement, scroll reveal, hand-drawn line animation and button press effects. Prefer CSS or existing animation libraries. Respect prefers-reduced-motion.

Support mobile, tablet, desktop and large desktop. Use clamp() for pixel typography. Avoid horizontal overflow and overlap of essential content. Use touch-friendly controls, mobile navigation, stacked project layouts and reduced decorative clutter on small screens.

## Strict constraints / negative prompt
Do not rebuild from scratch, migrate frameworks without approval, remove functionality or routes, delete project information, fabricate personal data, skills, experience, testimonials or screenshots, introduce unnecessary backend or dependencies, or copy proprietary reference assets.

Avoid generic AI-generated portfolio aesthetics, SaaS landing pages, repetitive rounded cards, bento grids, glassmorphism, gradient backgrounds, glowing effects, excessive pill-shaped buttons, stock photography, generic hero illustrations, excessive animations and conventional three-column project grids. Prioritize authentic ruled paper, retro pixel typography, handwritten annotations, taped photos, torn-paper labels, folder panels, asymmetric editorial layouts and intentional whitespace.

## Performance and accessibility
Optimize images, lazy-load below-the-fold assets, prevent layout shifts, use semantic HTML, preserve SEO metadata, maintain keyboard navigation, visible focus, descriptive alt text, readable typography and accessible contrast. Keep decorative elements non-interactive where appropriate.

## Implementation workflow
1. Audit codebase and plan.
2. Establish centralized design tokens.
3. Implement notebook and outer grid backgrounds.
4. Redesign navigation and hero.
5. Redesign About and Skills.
6. Redesign Projects and remaining existing sections.
7. Add scrapbook decorations and subtle motion.
8. Optimize responsive behavior.
9. Run available lint, type-check, test and build commands.
10. Fix introduced errors and review against the reference.

## Acceptance criteria
The final website closely follows the reference aesthetic, composition and visual hierarchy; has authentic scrapbook/notebook styling, distinctive pixel typography, colorful paper labels, handwritten details and folder-inspired projects; preserves real content, functionality and technology stack; works on mobile and desktop; passes available build and quality checks; avoids generic template aesthetics.

## Final deliverable
Implement directly within the existing project. Report the redesign summary, modified files, new reusable components, important design decisions, actual build/testing results and remaining issues or missing assets. Do not claim checks passed unless executed. Use the attached image and blueprint throughout. Prioritize visual fidelity, originality, maintainability, accessibility and preservation of existing functionality.
