---
name: Cosmic High-Performance System
colors:
  surface: '#141315'
  surface-dim: '#141315'
  surface-bright: '#3a393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1e'
  surface-container: '#201f22'
  surface-container-high: '#2a292c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#c9c5ce'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#928f98'
  outline-variant: '#47464d'
  surface-tint: '#c7c2e8'
  primary: '#c7c2e8'
  on-primary: '#302d4b'
  primary-container: '#0f0c29'
  on-primary-container: '#7c789b'
  inverse-primary: '#5e5b7c'
  secondary: '#ffabf3'
  on-secondary: '#5b005b'
  secondary-container: '#fe00fe'
  on-secondary-container: '#500050'
  tertiary: '#ffaaf7'
  on-tertiary: '#5a005d'
  tertiary-container: '#250026'
  on-tertiary-container: '#ba54b8'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e4dfff'
  primary-fixed-dim: '#c7c2e8'
  on-primary-fixed: '#1b1835'
  on-primary-fixed-variant: '#464363'
  secondary-fixed: '#ffd7f5'
  secondary-fixed-dim: '#ffabf3'
  on-secondary-fixed: '#380038'
  on-secondary-fixed-variant: '#810081'
  tertiary-fixed: '#ffd6f7'
  tertiary-fixed-dim: '#ffaaf7'
  on-tertiary-fixed: '#37003a'
  on-tertiary-fixed-variant: '#7b167d'
  background: '#141315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
  cosmic-black: '#05050A'
  starlight-white: '#F8F9FA'
  magenta-glow: '#FF00FF'
  orchid-pulse: '#DA70D6'
  glass-stroke: rgba(255, 255, 255, 0.15)
typography:
  display-xl:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-xl-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 48px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is engineered to evoke the vast, high-performance atmosphere of deep space exploration. It targets users who value cutting-edge technology and immersive digital environments. The brand personality is **Cosmic, Advanced, and Ethereal**, balancing the cold precision of high-tech instrumentation with the vibrant, organic energy of celestial phenomena.

The visual style is a refined execution of **Glassmorphism** combined with **High-Contrast Neon** accents. The interface relies on deep obsidian layers, semi-transparent frosted surfaces, and vibrant light-leak effects to simulate a futuristic heads-up display (HUD). This creates a sense of depth and atmospheric immersion while maintaining the rigorous legibility required for high-performance applications.

## Colors

The palette is anchored in a triple-tone dark mode. The base is `#0F0C29`, a deep cosmic navy that provides more depth than a standard black. For absolute depth in backgrounds and containers, `cosmic-black` is utilized.

Chromatic energy is driven by two key accents:
- **Primary Magenta (`#FF00FF`):** Used for critical actions, active states, and primary brand elements. It represents the "glow" of advanced energy sources.
- **Orchid Purple (`#DA70D6`):** A softer, secondary accent used for data visualization, waveforms, and decorative UI highlights.

The "Safe" visual identity ensures that despite these high-energy colors, the UI remains dependable. Neutral tones are kept cool-gray to prevent clashing with the navy base, while glass-stroke outlines provide the structural definition necessary for low-light legibility.

## Typography

This design system utilizes a high-tech sans-serif pairing to ensure maximum utility and aesthetic alignment. **Inter** is the headline font, selected for its precision and systematic appearance at large scales. It handles display text with a tight, technical feel.

**Source Sans 3** serves as the body typeface. Its humanist qualities provide a necessary warmth and extreme legibility against dark backgrounds, ensuring that long-form data or descriptions are easy to digest. 

Special emphasis is placed on the `label-caps` style, which uses wide letter-spacing to mimic aerospace instrumentation and technical labels found in futuristic cockpits.

## Layout & Spacing

The layout philosophy follows a **Fluid Grid** model with a base-4 spatial system. This ensures that every element feels mathematically aligned, reinforcing the "high-performance" brand pillar.

- **Mobile:** A 4-column grid with 20px side margins. Elements typically stack vertically, but secondary controls may use a 2-column horizontal split.
- **Desktop:** A 12-column grid with a maximum content width of 1440px. The 24px gutter provides generous breathing room, essential for preventing "visual noise" in a dark, high-contrast environment.

Vertical rhythm is strictly maintained using the `stack` variables, ensuring that the relationships between headlines, body text, and glass containers are consistent across all viewports.

## Elevation & Depth

Hierarchy is established through **Backdrop Blurs** and **Tonal Layers** rather than traditional shadows. Because the background is cosmic and dark, shadows are largely invisible. Instead, the design system uses the following techniques:

1.  **Z-Layer 0 (Background):** The `#0F0C29` cosmic base.
2.  **Z-Layer 1 (Cards/Panels):** Semi-transparent surfaces (approx. 40% opacity) with a `20px` backdrop blur. These containers feature a 1px solid stroke of `glass-stroke` to define their boundaries.
3.  **Z-Layer 2 (Modals/Popovers):** Higher opacity surfaces (approx. 80% opacity) with a `40px` backdrop blur. These are often accompanied by a subtle external glow in `magenta-glow` at 5% opacity to simulate light emitting from the component.
4.  **Active States:** Interactive elements utilize a "Neon Inner Glow"—a 1px inner border using the primary magenta or orchid purple.

## Shapes

The design system adopts a **Rounded** (Level 2) shape language. This softens the technical precision of the dark-mode aesthetic, making the "Ethereal" aspect of the brand feel more accessible and modern.

- **Standard Elements:** 0.5rem (8px) radius for inputs and small buttons.
- **Large Components:** 1rem (16px) radius for cards, modals, and main glass panels.
- **Functional Icons:** Contained within circles or 0.75rem rounded squares to maintain the futuristic UI pattern.

## Components

### Buttons
Primary buttons are high-impact: a solid `magenta-glow` fill with black text. Secondary buttons are "Ghost Glass"—transparent with a white border and 10% white fill. All buttons should have a subtle outer glow on hover to simulate "powering up."

### Cards
Cards are the core of the layout. Use a `20px` backdrop blur with a 1px `glass-stroke`. The top-left corner may optionally include a small, 2px wide vertical accent line in Orchid Purple to denote category or status.

### Inputs & Form Fields
Input backgrounds should be a darker shade than the panels they sit on. The active state is defined by a 1px `magenta-glow` border and a tiny magenta light-dot in the corner of the label.

### Chips & Tags
Small, pill-shaped elements with low-opacity Orchid backgrounds and high-contrast Orchid text. These should feel like small "indicators" on a dashboard.

### Futuristic Elements (Special)
- **Voice Waveforms:** Use the Orchid Purple accent with a varying opacity gradient.
- **Audio Spheres:** Primary magenta with a heavy `60px` blur radius behind the element to create a "bloom" effect.
- **Progress Bars:** Dual-gradient bars transitioning from Orchid to Magenta, housed in a translucent track.