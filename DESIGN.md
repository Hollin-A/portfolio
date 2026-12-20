# Design

The brief every visual and copy change is checked against. The restyle and the content rewrite are separate Issues that implement it.

## Principles

- Minimal and technical. Plenty of whitespace.
- One accent colour, used sparingly to highlight what matters.
- Content first: text carries the page, decoration does not.

## Typography

Geist for text, Geist Mono for metadata (dates, technologies, labels). Both load through `next/font` and are exposed as CSS variables.

| Role             | Font       | Size (rem) | Line height | Weight |
| ---------------- | ---------- | ---------- | ----------- | ------ |
| Page title (h1)  | Geist      | 1.5        | 1.3         | 600    |
| Section heading  | Geist      | 1.125      | 1.4         | 600    |
| Body             | Geist      | 1          | 1.6         | 400    |
| Entry title      | Geist      | 1          | 1.6         | 500    |
| Metadata / label | Geist Mono | 0.875      | 1.5         | 400    |

Body text is never smaller than 1rem. Metadata is never smaller than 0.875rem.

## Colour

Tokens as hex values. Define them once as CSS variables and switch them by theme.

| Token      | Light     | Dark      |
| ---------- | --------- | --------- |
| background | `#ffffff` | `#0a0a0a` |
| surface    | `#f5f5f5` | `#171717` |
| text       | `#171717` | `#ededed` |
| muted text | `#595959` | `#a3a3a3` |
| border     | `#d4d4d4` | `#333333` |
| accent     | `#15803d` | `#4ade80` |

The accent is a signal green: a darker shade in light, a lighter shade in dark.

Contrast ratios. WCAG AA needs 4.5:1 for text; every text pair passes.

| Pair                 | Light | Dark  |
| -------------------- | ----- | ----- |
| text on background   | 17.93 | 16.91 |
| text on surface      | 16.44 | 15.31 |
| muted on background  | 7.00  | 7.85  |
| muted on surface     | 6.42  | 7.11  |
| accent on background | 5.02  | 11.36 |
| accent on surface    | 4.60  | 10.29 |

Border is decorative (1.48 light, 1.57 dark against background) and never carries text. The focus ring uses the accent, which is above 3:1 against the background in both themes.

## Layout and spacing

- A single left-aligned column. Max width 48rem (768px), with 1.5rem side padding.
- Spacing scale (rem): 0.25, 0.5, 1, 1.5, 2, 3, 4. Use only these.
- Space between sections: 3rem. Between entries in a section: 1.5rem. Between a heading and its content: 1rem.
- Page top and bottom padding: 4rem.

## Elements

- **Accent at rest:** the accent colour also shows at rest in exactly one place: the positioning line under the name (`hero.title`). Link hover and focus use it as described below. The word "present" in work dates is not accent coloured.
- **Section heading:** Geist 1.125rem, weight 600, text colour. No underline, no rule, no accent.
- **Link:**
  - Rest: text colour, 1px underline in the muted colour, offset 0.2em.
  - Hover: text and underline switch to the accent colour.
  - Focus (keyboard): 2px accent outline, 2px offset. Never removed.
- **Work role entry:** role and company in Geist weight 500; dates in Geist Mono, muted, on the line below; one short description in body text. Date ranges use an en dash with spaces everywhere: "2024 – 2026", "Oct 2026 – present".
- **Project entry:**
  - Image: from 640px up, 240px wide, 16:9, to the left of the text with a 1.5rem gap. Below 640px, full width above the text. Both: 8px radius, 1px border in the border colour, `object-cover` anchored top left. A project without an image (this site) has its text take the full width. Images get meaningful alt text, or empty alt if purely decorative.
  - Text: the name is plain text (Geist weight 500), not a link. Then one short description.
  - Links row, under the description: technologies in Geist Mono muted on the left; every link in `links` (Live, Demo, Code) on the right as labelled text links. Below 640px the row wraps.
- **Footer line:** one line of muted Geist Mono text saying the site is built by a software factory, with "software factory" linking to this repo (https://github.com/Hollin-A/portfolio).

## Theme toggle

- Two states: light and dark.
- The first visit follows the system setting (`prefers-color-scheme`). The visitor's choice is stored in `localStorage` and wins on later visits.
- No flash of the wrong theme on load: set the theme on `<html>` from a small inline script in `<head>` before first paint.
- A real `<button>`, keyboard accessible, with an accessible label that names the action (for example "Switch to dark theme") and updates with the state. Visible focus ring as for links.
- Icon only, no text label. 2rem square hit area. Shows a moon in light mode and a sun in dark mode: 1rem inline SVGs in the muted colour, text colour on hover.
- Placed top right of the column. Not accent coloured.

## Icon

`src/app/icon.svg` is the site icon; there is no `favicon.ico`. A 32×32 viewBox, a rounded square (radius 7) filled `#0a0a0a`, a lowercase monospace *h* in `#ededed` followed by an underscore cursor in `#4ade80`. Drawn as paths, not text, because the browser does not load the site's fonts for the icon. Readable at 16px. Not shown on the page.

## Motion

None. No transitions, no animation, no scroll effects. Hover and focus states change instantly.

## Voice

- Short and specific. State outcomes and decisions.
- Use numbers only where they are true and can be backed up.
- No adjectives describing the author (no "passionate", "experienced", "driven").
- Plain words, active voice, no filler.
- Word limits: intro at most 35 words; each work role at most 20; each project at most 25.

## Avoid

- Gradients.
- Large hero images.
- Project images wider than 240px on screens 640px and up.
- Decorative animation.
- Accent colour used more than about once per section.
