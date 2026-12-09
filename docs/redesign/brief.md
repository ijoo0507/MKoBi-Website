# MKoBi website refresh
Owner: Michigan Korean Business Society at University of Michigan
Live reference: https://mkobi.org

## Task
Revamp the existing website, preserving its framework, routes, branding, real assets, and functional links. Inspect the provided repository before editing. This bundle is a design/implementation handoff, not the original source code. If the repository is absent, ask for it rather than pretending to modify the live site.

Make MKoBi feel like a real student community, not a corporate startup. Show social life, friendship and belonging alongside career development. Use actual club photos, not stock or AI-generated people.

## Visual direction
Michigan navy #00274C, maize #FFCB05, warm ivory #F5F3EE, white, charcoal #202020. Strong typography, generous space, photos with a collegiate editorial feel, modest corner radii, minimal gradients or decorative animation. Avoid generic icon cards and inflated marketing language.

## Homepage
1. Compact brand/navigation: Home, About, Members, Apply.
2. Hero with a large real group photo, headline “Find your people at Michigan.”, one line “Michigan Korean Business Society”, primary Join MKoBi CTA and optional About link.
3. “Life at MKoBi” — horizontal, touch-swipeable gallery of real social and professional events: dinners, Fishbowl study nights, retreats, networking, game days (only label events actually pictured). Use scroll snap, arrows on large screens and optional gentle auto-scroll with pause, focus and reduced-motion support. No full-screen rotating hero.
4. “More than business.” — a compact editorial image/text section showing friendships, mentorship and career development. Avoid repetitive paragraph copy.
5. “Where our members go” — keep all existing 16 company logos; add supplied verified placements. Prefer a clean two-row marquee or responsive logo grid; consistent optical sizing, no card borders, accessible names, pause and reduced-motion handling.
6. “Meet our newest cohort” — feature Fall 2026 group photo if supplied and link to Members.
7. Simple footer with current email and social links.

## Other pages
- About: photo-forward collage; retain three pillars (professional development, network, community) with one short sentence each. Reuse existing event images.
- Members: retain every existing member and founder. Insert FA 2026 above WN 2026; five new members from supplied data. Consistent portraits and name/major/year; responsive grid. Older cohorts may be collapsible with clear accessible controls. Executive board changes only when approved and effective.
- Apply: keep functional links and FAQ. Simplify copy and make timeline vertical on small screens. Current Fall 2026 dates are historical; do not invent Winter 2027 dates or imply old forms are open. Ask for updated recruitment information.

## Engineering requirements
- Adapt to existing framework; don't rewrite just for novelty.
- Test 320, 375, 390, 768, 1024, 1440 and 1920px widths. No page-level horizontal overflow, clipped copy, overlapping navigation, or offscreen controls.
- Desktop nav, accessible mobile menu, keyboard focus, alt text, sufficient contrast.
- Gallery may scroll internally; use appropriate aspect ratios and object-fit; optimize images, lazy-load below fold, preserve meaningful crops.
- Keep existing URLs and links, metadata and deployment configuration.
- Run existing lint/build/test commands; report changes and missing assets.
- Never invent names, headshots, company placements or event photos. Use explicit development placeholders if data is missing; don't publish placeholders.
- Do not deploy to production without owner approval.

## Existing site baseline (observed December 2026)
Routes: /, /about, /members, /apply.
Current About has three pillars and four photos including “always at fishbowl.”
Existing company logos: Apple, Capital One, Estée Lauder, EY, FactSet, Invesco, LG Energy Solution, Palantir, Samsung, Strategy&, Subaru, Tesla, Aramco, PwC, Qualcomm, BCG.
Members: executive board, WN 2026, FA 2025, WN 2025, FA 2024, WN 2024, FA 2023, founders.
Footer email: michigankobi@gmail.com. Preserve real Instagram and LinkedIn links from source.
