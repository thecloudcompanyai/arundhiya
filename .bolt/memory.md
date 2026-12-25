# Project memory

## Product intent & audience

- **Arundhiya Foods & Naturals** — B2B natural/bio-ingredient supplier website (Vite + React + TS).
- Audience: manufacturers sourcing ingredients (spices, fruit/vegetable powders, natural colours, essential oils, herbal extracts).
- Cinematic full-screen animated hero is the centerpiece; site built around it.
- Sections: animated hero → final selection screen → tabbed ingredient catalogue → About (sourcing stats) → Industries → footer with contact + Request a Quote popup (header, hero, footer entry points).

## Brand personality & voice

- Premium, cinematic, editorial-ad feel — a designed advertisement per category, not a corporate template.
- Confident, benefit-led copy, visually secondary to hero animation.
- Hero closes on a brand-capstone message ("One partner. Six ways to source nature.") reinforcing full-catalogue positioning.

## Visual design & UX direction

- **Desktop hero geometry:** text on left half, image on right half — no overlapping layers (client disliked photo-over-text).
  - Category text slides in from left (scale + opacity), anchored left; ingredient image rises from bottom and settles right; float hold; vertical/diagonal exit.
  - Background colour cross-fades between scenes.
- **Mobile hero geometry:** vertical composition — ingredient image on top, category text below.
  - Images animate horizontally across the top, alternating left→right / right→left per scene.
  - Category text enters from left underneath; supporting buttons separated at the bottom.
- Category background colours: SPICES `#48152F`, FRUIT POWDERS `#B95D22`, NATURAL COLOURS `#54265F`, VEGETABLE POWDERS `#315C30`, ESSENTIAL OILS `#075D56`, HERBAL EXTRACTS `#173D27`.
- Enormous bold uppercase condensed white typography per category.
- All six categories use client-supplied transparent PNG cutouts; no rectangular photo cards. Same assets reused in catalogue cards.
- **Final montage scene:** after six category scenes, hero transitions to a montage — all six ingredient groups reveal one by one in a collage on dark brand background; ends play-once (no loop-back). On mobile, montage places the six-image grid above its message.
- Final selection screen: "EXPLORE OUR INGREDIENTS" on premium dark background, six categories in one row, staggered entrance, hover lift/zoom, click opens matching catalogue tab.
- Nav: logo left, Home/About/Ingredients/Industries/Contact center, REQUEST A QUOTE right; transparent → solid on scroll; mobile menu.
- `prefers-reduced-motion` fallback.

## Decisions, constraints & rationale

- GSAP timelines drive hero; Framer Motion for final-screen stagger; Tailwind styling; lucide-react icons only (per `.bolt/prompt`; no other UI/icon packages).
- Desktop split layout unchanged by mobile work; mobile breakpoint separates scene into two zones (image top, text bottom).
- Client cutouts replaced stock for all six categories; per-category image slots remain swap-friendly.
- Montage implemented as a true animated hero scene so the brand story concludes the sequence.
- Catalogue tabs use stable ids so final-screen clicks open the correct tab.
- Float and exit tweens kept on separate property/timing layers to avoid conflicting GSAP tweens.
- Preloading hero images to prevent flicker; build and type checks pass after mobile pass.
- **Contact email:** the client's business email is now applied consistently across all mail touchpoints (footer contact, Request a Quote form, any enquiry/`mailto:` references) — treat it as the single source of truth for site-wide correspondence.

## Open questions & assumptions

- Mobile hero motion (alternating side-to-side image entries) not yet client-reviewed — expect timing/direction tweaks.
- Montage copy and collage arrangement not yet client-approved — expect tweaks to layout/order/timing.
- Hero ends on the montage (play-once); confirm whether any loop/scroll-replay behavior is still wanted.
- Catalogue product detail depth, quote form fields/validation, CMS/content sourcing undefined.
- Industries section content beyond placeholder unconfirmed.