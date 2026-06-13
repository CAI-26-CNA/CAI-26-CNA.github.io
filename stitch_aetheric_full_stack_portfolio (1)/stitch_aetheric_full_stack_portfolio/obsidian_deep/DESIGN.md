---
name: Obsidian Deep
colors:
  surface: '#0e141a'
  surface-dim: '#0e141a'
  surface-bright: '#343a41'
  surface-container-lowest: '#090f15'
  surface-container-low: '#171c23'
  surface-container: '#1b2027'
  surface-container-high: '#252a32'
  surface-container-highest: '#30353d'
  on-surface: '#dee3ec'
  on-surface-variant: '#c6c5d5'
  inverse-surface: '#dee3ec'
  inverse-on-surface: '#2c3138'
  outline: '#908f9e'
  outline-variant: '#454652'
  surface-tint: '#bdc2ff'
  primary: '#bdc2ff'
  on-primary: '#121f8b'
  primary-container: '#5e6ad2'
  on-primary-container: '#fdfaff'
  inverse-primary: '#4854bb'
  secondary: '#c9c6c7'
  on-secondary: '#313032'
  secondary-container: '#474648'
  on-secondary-container: '#b7b4b6'
  tertiary: '#c6c6c7'
  on-tertiary: '#2f3131'
  tertiary-container: '#727474'
  on-tertiary-container: '#fbfbfb'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dfe0ff'
  primary-fixed-dim: '#bdc2ff'
  on-primary-fixed: '#000965'
  on-primary-fixed-variant: '#2e3aa2'
  secondary-fixed: '#e5e1e3'
  secondary-fixed-dim: '#c9c6c7'
  on-secondary-fixed: '#1c1b1d'
  on-secondary-fixed-variant: '#474648'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#0e141a'
  on-background: '#dee3ec'
  surface-variant: '#30353d'
typography:
  display:
    fontFamily: Geist
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.02em
  code:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-page: 40px
  bento-gap: 16px
  space-xs: 4px
  space-sm: 8px
  space-md: 16px
  space-lg: 32px
  space-xl: 64px
---

## Brand & Style
The design system is engineered for a high-fidelity personal portfolio that evokes a "Deep Space" aesthetic. It targets a technical, design-conscious audience by prioritizing precision, technical excellence, and a premium developer-centric feel. 

The visual style is a refined blend of **Minimalism** and **Glassmorphism**. It utilizes a near-black foundation to allow content to "float" within the interface. Depth is communicated through light, not shadow—specifically through subtle edge highlights, translucent surface layers, and ambient indigo glows. The emotional response should be one of quiet confidence, sophisticated utility, and modern craftsmanship.

## Colors
The palette is rooted in a monochromatic scale with a singular, high-energy indigo accent. 

- **Primary Background**: Use `#050506` for the base layer to achieve total black immersion.
- **Accent**: Indigo (`#5E6AD2`) is reserved for primary actions, active states, and focus indicators.
- **Surfaces**: Use `rgba(255, 255, 255, 0.05)` for container backgrounds to create the frosted glass effect.
- **Borders**: All borders must be thin (1px) and set to `rgba(255, 255, 255, 0.10)` to provide structure without heavy visual weight.
- **Gradients**: Use linear gradients for headlines, transitioning from White (`#FFFFFF`) to a muted silver (`#8A8F98`) at a 45-degree angle.

## Typography
The typography system uses **Geist** for technical precision in headings and UI labels, and **Inter** for readability in longer body text. 

Apply a text-mask gradient to `display` and `headline-lg` levels to simulate light hitting the surface. Use tight letter spacing for large headers to maintain a compact, "designed" feel. All body text should remain at a lower opacity (e.g., 70-80%) to maintain the hierarchy against bright white headings.

## Layout & Spacing
This design system utilizes an **Asymmetric Bento Grid** model. Layouts are constructed from varying rectangular modules that snap to a 12-column grid.

- **Desktop**: 12-column grid with 24px gutters. Bento boxes should span 4, 6, or 8 columns to create visual interest.
- **Tablet**: 6-column grid with 20px gutters.
- **Mobile**: Single column with 16px horizontal margins.

Spacing follows an 8pt rhythm. Focus on generous vertical padding (`space-xl`) between sections to reinforce the sense of "space." Ensure bento cells have internal padding of at least `space-lg`.

## Elevation & Depth
Depth is achieved through **Tonal Layering** and **Backdrop Blurs**. Avoid standard drop shadows.

- **Level 1 (Base)**: `#050506`.
- **Level 2 (Bento Cells)**: Surface glass with a `backdrop-filter: blur(12px)`.
- **Level 3 (Popovers/Modals)**: Higher opacity glass (`rgba(255, 255, 255, 0.08)`) with a subtle indigo outer glow (`0 0 30px rgba(94, 106, 210, 0.1)`).

Use a 1px border on all elevated elements to define the "glass" edge. Hover states should trigger a subtle increase in the backdrop blur or a slight brightening of the border opacity to 20%.

## Shapes
The shape language is modern and consistent. All bento modules and primary containers use `rounded-lg` (1rem / 16px) to provide a soft, professional look that balances the sharpness of the typography.

Small UI elements like tags or chips should use the pill-shape for maximum distinction. Avoid portraits; instead, fill shapes with abstract SVG patterns or syntax-highlighted code snippets.

## Components
- **Buttons**: Primary buttons use a solid Indigo background with a subtle "inner light" top border. Secondary buttons are ghost-style with a white border (10%) that brightens on hover.
- **Bento Cells**: These are the primary containers. They must include a subtle 1px border. Inside, use abstract geometric shapes or code mockups instead of photography.
- **Interactive Glows**: Use a hidden `div` with a radial gradient of the accent color that follows the mouse cursor within bento cells (20% opacity).
- **Chips/Badges**: Small, capsule-shaped containers with `label-md` text. Use for tech stack or project tags.
- **Inputs**: Darker than the background or matching the bento cell style. Focus state is a 1px Indigo border with a soft outer glow.
- **Motion**: Use `cubic-bezier(0.4, 0, 0.2, 1)` for all transitions. Limit movement to 8px (e.g., a card slightly lifting or an icon sliding) to maintain a feeling of stability and precision.