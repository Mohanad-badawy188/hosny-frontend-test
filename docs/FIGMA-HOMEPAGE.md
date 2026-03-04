# Figma → Pixel-Perfect Homepage

How to bring your new Figma homepage design into this Next.js app so it matches the design exactly.

---

## 1. What we need from you

Pick **one** of these:

| Option | What to share | Best for |
|--------|----------------|----------|
| **A. Figma link** | Share link with **can view** or **can edit**. Dev Mode makes specs easy. | Easiest; we implement from specs. |
| **B. Export + specs** | Export homepage as PNG/SVG (1x or 2x) + list of colors, fonts, spacing (or screenshot of Dev Mode). | When link can’t be shared. |
| **C. Figma variables** | If your file uses Variables, export or list them (colors, spacing, typography). | Design systems. |

---

## 2. Getting pixel-perfect values from Figma

### In Figma (Dev Mode or Inspect)

1. **Select the frame** (e.g. “Homepage – Desktop”).
2. **Right panel → Code / Inspect** (or switch to **Dev Mode**).
3. For each section you care about, note:
   - **Layout**: width, max-width, padding (top/right/bottom/left), gap.
   - **Typography**: font family, size (px), weight, line height, letter spacing.
   - **Colors**: hex or copy as CSS (e.g. `hsl(210 100% 50%)`).
   - **Border radius**, shadows, borders.

### Exporting assets

- **Images / illustrations**: Select layer → Export → PNG or SVG (use 2x for retina).
- **Icons**: Prefer SVG. Export from Figma or use an icon set if the design uses one.
- Put exported files in `public/` (e.g. `public/home/hero-bg.png`).

---

## 3. Where things live in this project

| Design part | In this repo |
|-------------|--------------|
| **Homepage** | `app/page.tsx` (composes sections) |
| **Sections** | `components/` (e.g. `hero-section.tsx`, `services-section.tsx`) |
| **Global styles** | `styles/globals.css` |
| **Design tokens** | `styles/figma-homepage-tokens.css` (Figma values) |
| **Tailwind theme** | `tailwind.config.ts` |
| **Fonts** | Loaded in layout / globals; add new ones in `app/layout.tsx` |

The app is **RTL** (Arabic). Layout and margins are mirrored; we keep that in mind when implementing from Figma.

---

## 4. Implementation workflow

1. **You share** the Figma link (or export + specs) for the new homepage.
2. **We define tokens** in `styles/figma-homepage-tokens.css` from your design (colors, spacing, font sizes).
3. **We map** each Figma section to a component (new or existing):
   - Hero → `components/hero-section.tsx`
   - Next section → corresponding component, etc.
4. **We implement** each section with:
   - Exact spacing (padding, gap, max-width)
   - Exact typography (font, size, weight, line-height)
   - Exact colors and borders/shadows
   - Exported images via `next/image`
5. **We keep** existing behavior (links, auth, CTA) and only change layout/style to match Figma.

---

## 5. Quick reference: current homepage sections

Current order in `app/page.tsx`:

1. `Navbar`
2. `HeroSection`
3. `ServicesSection`
4. `CoursesSection`
5. `SubjectsSection`
6. `FeaturesSection`
7. `LearningExperience`
8. `UniversitiesSection`
9. `TestimonialsSection`
10. `StatsSection`
11. `FAQSection`
12. `NewsletterSection`
13. `Footer`

Your new design might have different sections or order; we’ll match the structure to the Figma frame.

---

## Next step

Share your **Figma link** (with view access) or **exports + specs**, and we’ll implement the new homepage to be pixel-perfect with the design.
