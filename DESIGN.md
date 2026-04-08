# Design Brief

## Purpose
Premium automotive showcase and booking platform for BMW Official. Customers explore models, configure vehicles with color/variant selection, and book test drives or purchases.

## Tone
Refined luxury + modern industrial precision. Clean, editorial, photography-first. Minimalist UI that elevates the product.

## Differentiation
Dark-mode-first design with strategic BMW blue accents. High-fidelity product imagery dominates. Color swatches integrate directly into configurator UI. Booking flow positioned as exclusive, gated experience. Minimal radii (4px max) for automotive precision aesthetic.

## Color Palette (OKLCH)

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Background | 0.98 0 0 | 0.12 0 0 | Page base, surfaces |
| Foreground | 0.15 0 0 | 0.96 0 0 | Body text, primary content |
| Card | 0.96 0 0 | 0.16 0 0 | Model cards, sections |
| Primary (BMW Blue) | 0.58 0.18 259 | 0.68 0.22 259 | CTAs, accents, active states |
| Secondary | 0.88 0 0 | 0.20 0 0 | Alternative actions |
| Muted | 0.92 0 0 | 0.24 0 0 | Disabled, low emphasis |
| Border | 0.88 0 0 | 0.24 0 0 | Dividers, subtle edges |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Cancel, remove actions |

## Typography
- **Display**: Bricolage Grotesque — geometric, bold, uppercase accents for headlines
- **Body**: DM Sans — clean, efficient, readable at all sizes
- **Mono**: JetBrains Mono — pricing, technical specs, configurator output
- **Scale**: 12px (trim/label), 14px (body), 18px (section), 28px (hero), 36px (page title)

## Elevation & Depth
- **Flat base**: Dark background (L 0.12) with no visual noise
- **Cards**: Subtle shadow-card (2px shadow, 0.08 opacity) on L 0.16 backgrounds
- **Featured**: Shadow-elevated (8px blur, 0.15 opacity) on configurator selections and primary CTAs
- **No gradients**: Pure solid colors; depth via layering and shadows only

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header/Nav | Dark card (L 0.16) with border-b, white text, BMW blue on hover | Navigation, logo |
| Hero Section | Full-width dark background (L 0.12) with centered product image, white copy | Hero statement, CTA |
| Model Grid | Dark background with light cards (L 0.16), shadow-card, 3-column on desktop | Model showcase |
| Configurator | Dark background, 2-column layout: image left, controls right, color swatches as circular chips | Interactive selection |
| Booking Form | Light card (L 0.96) on dark background, form fields with L 0.92 inputs, BMW blue submit | Booking experience |
| Footer | Dark card (L 0.16) with border-t, muted foreground, links in blue | Footer navigation |

## Component Patterns
- **Buttons**: Primary (blue bg, white text), Secondary (transparent, blue border), Disabled (muted)
- **Inputs**: L 0.92 background, L 0.24 border on dark mode, focus ring in BMW blue
- **Chips/Tags**: Inline color swatches (circular, 32px), label below
- **Price Display**: Mono font, L 0.68 blue on dark, live update on variant change
- **Form Labels**: Trim class (uppercase, 0.75rem, letter-spacing 0.08em, 600 weight)

## Spacing & Rhythm
- **Grid**: 4px base unit; 8px (xs), 16px (sm), 24px (md), 32px (lg), 48px (xl) margins
- **Cards**: 24px padding (md)
- **Type line-height**: 1.5 (body), 1.2 (headers)
- **Mobile-first breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)

## Motion
- **Transition default**: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) — smooth, professional
- **Fade-in**: 0.4s for section reveals on scroll
- **Slide-in-up**: 0.4s for form fields, card entries
- **Hover states**: Color shift on buttons + shadow-elevated lift (no scale, no rotation)

## Signature Detail
Color swatch integration: configurator displays color options as 32px circular chips with actual hex preview. Clicking a swatch updates live price display via mono font. Automotive precision meets interactive delight.

## Constraints
- No full-page gradients
- No playful animations (no bounce, no rotate, no wiggle)
- Radii: 0px (corners), 4px (inputs/buttons), 8px (cards max)
- All token colors via CSS custom properties; no arbitrary hex values
- Maintain AA+ contrast in both light and dark modes
