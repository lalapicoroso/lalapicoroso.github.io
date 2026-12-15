# Portfolio design and mobile audit

Audit date: 2026-12-15. Source: the rendered home and all eight hash-routed case studies, at desktop and phone widths.

## Scope

The system applies to the portfolio shell and editorial case-study UI. Yuda and Dialpad include specimens of other products; their internal colors, type and geometry are intentionally independent. The home gallery and the Built system figure are intentional horizontal scrollers, not page-overflow defects.

## Findings and decisions

- Typography has three principal roles: Archivo for display, Inter for reading and UI, JetBrains Mono for metadata. IBM Plex Mono remains a deliberate Built/About detail. Fallback stacks are normalized without replacing those families.
- The unusual editorial sizes (54.4, 25.6, 19.2px and their mobile counterparts) are already an explicit, consistent case-study scale and are preserved. Work descriptions, case metadata and navigation move from 15.2/14.4px to 15/14px.
- Reading text remains #3a3a4a. Secondary descriptions consolidate on #4a4a5a; metadata and captions consolidate on #6a6a7a. Product-specific neutrals are not changed.
- The core radius scale is 12, 16, 24, 32px plus pill/circle. Home stat/writing cards move from 22 to 24px; Built cover from 26/18 to 24px; editorial media and their containers share 24px instead of mixing 28, 30.72 and 18px.
- Portfolio outlines remain 2px and dividers 1px. Solid shadow roles are 3, 4, 6 and 10px. The single 5px “View more” shadow now uses the 4px compact-card role.
- Spacing keeps the existing 2px/4px-based optical rhythm. The shared container remains 1200px with the existing fluid gutter; a strict 8px grid would damage intentional alignment.

## Mobile findings

- Yuda: color-pair rows and action tables forced their panels beyond the right edge. At up to 900px, panels stack, color pairs wrap into two rows, tables use fixed layout, and button labels wrap inside their cells. At up to 360px, cell padding and button type reduce slightly so complete words remain intact.
- Built: the 836px system figure is inside a labelled horizontal viewer so its small text remains legible. It does not widen the document.
- Home photography: the off-screen items belong to the horizontal carousel. They do not widen the document.
- All nine routes passed overflow, failed-image and aspect-ratio checks at 320, 390, 768 and 1280px, with no browser runtime errors. Decorative hover-line segments positioned outside a card were excluded from page-overflow detection.

## Image review

All rendered images load successfully. No content-box aspect-ratio distortion was measured. The home and project imagery uses contain/cover where cropping is part of the design. Resolution was checked against rendered size rather than file size alone; the Built REPS system figure is intentionally shown at its native 836px width inside its horizontal viewer.

At standard display density, no image is enlarged beyond its intrinsic width. On 2x retina displays, several editorial screenshots have less than two source pixels per displayed CSS pixel. The most noticeable are Yuda's design-system overview and the Built REPS system board. These need fresh 2x exports from their source files for a genuine sharpness improvement; an interpolated upscale would only make the files larger without restoring detail.

## Reusable Figma components

Navigation/Pill; Work/Card (featured and tile); Chip; Metric/Card; Case/Section Heading; Case/Back Link; Case/Prototype Frame; Text/Marker; About/Portrait; About/AI Row. Desktop and mobile examples document responsive behavior; they are not claimed to be automatic Figma breakpoints.
