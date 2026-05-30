---
name: Spectre Architectural
colors:
  surface: '#faf8ff'
  surface-dim: '#d4d9f2'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e3e7ff'
  surface-container-highest: '#dce1fb'
  on-surface: '#151b2d'
  on-surface-variant: '#434653'
  inverse-surface: '#2a3043'
  inverse-on-surface: '#eef0ff'
  outline: '#737784'
  outline-variant: '#c3c6d5'
  surface-tint: '#2559bd'
  primary: '#00327d'
  on-primary: '#ffffff'
  primary-container: '#0047ab'
  on-primary-container: '#a5bdff'
  inverse-primary: '#b1c5ff'
  secondary: '#006d37'
  on-secondary: '#ffffff'
  secondary-container: '#6bfe9c'
  on-secondary-container: '#00743a'
  tertiary: '#651f00'
  on-tertiary: '#ffffff'
  tertiary-container: '#8b2e01'
  on-tertiary-container: '#ffaa8a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2ff'
  primary-fixed-dim: '#b1c5ff'
  on-primary-fixed: '#001946'
  on-primary-fixed-variant: '#00419e'
  secondary-fixed: '#6bfe9c'
  secondary-fixed-dim: '#4ae183'
  on-secondary-fixed: '#00210c'
  on-secondary-fixed-variant: '#005228'
  tertiary-fixed: '#ffdbcf'
  tertiary-fixed-dim: '#ffb59a'
  on-tertiary-fixed: '#380d00'
  on-tertiary-fixed-variant: '#802900'
  background: '#faf8ff'
  on-background: '#151b2d'
  surface-variant: '#dce1fb'
  border-subtle: '#E5E7EB'
  surface-white: '#FFFFFF'
  text-muted: '#94A3B8'
  accent-warning: '#F59E0B'
typography:
  display-xl:
    fontFamily: Inter
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 80px
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 32px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 32px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system embodies a high-end digital magazine aesthetic, prioritizing clarity, confidence, and precision. It is designed to resonate with B2B stakeholders and premium residential clients who value order and professional excellence.

The style is **Minimalist & Architectural**. It relies on structured white space, ultra-thin boundaries, and a refined typographic hierarchy to convey luxury. Instead of using depth-based effects like shadows, the system uses a rigorous grid and hairline strokes to organize information, resulting in a UI that feels "light" yet authoritative.

## Colors
The palette is rooted in a "Pure White" foundation to maximize the magazine feel. 

- **Primary Blue:** Reserved for brand identity, secondary actions, and structural accents.
- **Success Green:** A high-contrast functional color used exclusively for "conversion moments"—CTA buttons and pricing highlights—to draw immediate focus.
- **Neutral:** A deep navy-black (#020617) is used for typography to ensure maximum legibility against the white background, while a light gray (#E5E7EB) defines the structural borders.

## Typography
The system uses **Inter** exclusively to maintain a modern, systematic appearance. 

The typographic hierarchy is aggressive: large display headings use heavy weights and tight letter-spacing to create a "bold statement" effect. Conversely, body text uses generous line heights (1.7x+) and slight positive letter-spacing to ensure the reading experience is effortless and airy. Small labels should be set in all caps with wide tracking for a sophisticated, editorial touch.

## Layout & Spacing
The layout follows a **Fixed Grid** model on desktop, centered with wide margins to create a "framed" magazine look. 

- **Breathing Room:** Section vertical spacing is intentionally oversized (120px+) to prevent the UI from feeling cluttered.
- **The Module System:** Content is organized into modules separated by 1px solid borders (#E5E7EB). 
- **Responsiveness:** On mobile, margins shrink to 20px, and the `display-xl` font scales down significantly to maintain balance.

## Elevation & Depth
This design system rejects shadows and traditional depth. Instead, it utilizes **Low-contrast outlines** and **Tonal separation**.

- **Layers:** Use pure white (#FFFFFF) for the base and primary surfaces.
- **Separation:** Use a 1px solid line in `#E5E7EB` for all dividers, card borders, and section breaks. 
- **Interaction:** Depth is signaled through color transitions (e.g., a button filling with color) rather than physical elevation.

## Shapes
Shapes are disciplined and mostly "Soft" to balance the clinical nature of the grid. 

A 4px (`0.25rem`) corner radius is the standard for buttons and input fields, providing just enough approachability without losing the professional, "architectural" edge. Cards and large modules should remain sharp (0px) or use the standard 4px to maintain the magazine aesthetic.

## Components
- **Buttons:** Primary CTAs use the Success Green (#2ECC71) with white text. Secondary actions use the Primary Blue (#0047AB) or a 1px border. Transitions must be "smooth" (200ms ease-in-out).
- **Inputs:** Clean, 1px bordered boxes. On focus, the border transitions to Primary Blue. No background fills.
- **Chips:** Small, uppercase labels with a light gray border. Use for service categories (e.g., "COMMERCIAL," "DEEP CLEAN").
- **Cards:** No shadows. Use a 1px `#E5E7EB` border. Ensure internal padding is at least 32px to maintain the "breathing" philosophy.
- **Data Tables:** Horizontal lines only. Remove vertical grid lines to keep the layout feeling fluid and modern.
- **Price Highlights:** Text set in Success Green, often paired with a slightly larger font weight to denote importance.