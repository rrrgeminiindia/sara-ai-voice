---
name: Cyber Audio
colors:
  surface: '#12121A'
  surface-dim: '#131317'
  surface-bright: '#39393d'
  surface-container-lowest: '#0e0e12'
  surface-container-low: '#1b1b1f'
  surface-container: '#1f1f23'
  surface-container-high: '#2a292e'
  surface-container-highest: '#353439'
  on-surface: '#e4e1e7'
  on-surface-variant: '#debec8'
  inverse-surface: '#e4e1e7'
  inverse-on-surface: '#303034'
  outline: '#a68992'
  outline-variant: '#574048'
  surface-tint: '#ffb0cd'
  primary: '#ffb0cd'
  on-primary: '#640039'
  primary-container: '#f751a1'
  on-primary-container: '#570032'
  inverse-primary: '#b4136d'
  secondary: '#ddb7ff'
  on-secondary: '#490080'
  secondary-container: '#6f00be'
  on-secondary-container: '#d6a9ff'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00a572'
  on-tertiary-container: '#00311f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffd9e4'
  primary-fixed-dim: '#ffb0cd'
  on-primary-fixed: '#3e0022'
  on-primary-fixed-variant: '#8c0053'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#131317'
  on-background: '#e4e1e7'
  surface-variant: '#353439'
  border: '#1F1F2E'
  text-primary: '#F8FAFC'
  text-secondary: '#94A3B8'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 24px
  gutter: 16px
  section-gap: 40px
---

## Brand & Style

This design system is engineered for high-end consumer AI voice interfaces, blending the precision of technical instrumentation with the fluid, organic nature of human speech. It leverages a **Futuristic Glassmorphism** style, characterized by deep spatial depth, luminous accents, and a high-contrast dark environment.

The brand personality is **sophisticated, responsive, and ethereal**. It aims to evoke a sense of "technological magic"—where the interface feels like a living, breathing digital entity rather than a static tool. Visuals are dominated by glowing orbs and rhythmic waveforms that provide immediate visual feedback to the user's voice, creating a high-fidelity emotional connection between the user and the AI.

## Colors

The palette is rooted in a "Rich Onyx" void to maximize the luminance of neon accents. 

- **Primary Accent (#EC4899):** Used for the core energy source, representing active thought and emotional inflection. It should be applied to the most critical interactive elements and the heart of the voice orb.
- **Secondary Accent (#A855F7):** Represents the flow of data and active processing. Used for waveforms and secondary active states.
- **Success Tone (#10B981):** A "Quantum Emerald" reserved strictly for confirmation and ready states.
- **Base Surfaces:** The background uses `#0B0B0F` for maximum depth, while `#12121A` is used for containers to provide subtle elevation. Borders use `#1F1F2E` to maintain structure without breaking the dark immersion.

## Typography

The typography strategy pairs the wide-set, technical aesthetic of **Sora** for headlines with the razor-sharp clarity of **Hanken Grotesk** for functional text. 

Headlines should be treated as display elements, often utilizing the wider letterforms of Sora to convey a premium, tech-forward feel. Body text relies on Hanken Grotesk's contemporary grotesque structure to ensure legibility against high-contrast backgrounds. Use "Crisp Platinum" for all primary messaging and "Starlight Gray" for metadata, secondary labels, and inactive states to establish a clear hierarchy of information.

## Layout & Spacing

The layout philosophy utilizes a **Fluid Grid** with generous safe areas to allow the central AI orb to command the focal point of the interface. 

- **Mobile:** A 4-column grid with 24px side margins. Elements are primarily centered to emphasize the "voice-first" nature of the product.
- **Desktop/Tablet:** A 12-column grid where content is often centered in a constrained max-width container (e.g., 800px) to prevent the voice visualizers from feeling overstretched.
- **Spacing Rhythm:** Based on an 8px base unit. Components should use standard increments (16, 24, 32, 48) to maintain a rigorous, mathematical structure that contrasts with the fluid, organic shapes of the AI visuals.

## Elevation & Depth

Depth in this design system is created through **Luminous Layering** rather than traditional shadows.

- **Level 0 (Background):** Pure `#0B0B0F` onyx.
- **Level 1 (Surfaces):** `#12121A` containers with a subtle 1px border of `#1F1F2E`.
- **Level 2 (Glass):** Floating controls use a 75% opaque blur (`20px`) to appear as if hovering above the background void.
- **Luminosity:** Hierarchy is primarily signaled by glow intensity. The central AI orb possesses the highest "elevation" via a multi-staged CSS drop shadow: a tight 40px magenta glow followed by a diffused 80px orchid purple aura. Use these glowing "blobs" sparingly to highlight active interaction zones.

## Shapes

The design system uses a **Pill-shaped (3)** approach for functional components, mirroring the organic and fluid nature of the AI voice. 

Standard buttons and input chips are fully rounded (pill-shaped). Larger containers and cards use a `rounded-2xl` (32px) or `rounded-3xl` (48px) radius to maintain a soft, approachable feel despite the dark, aggressive color palette. The "Main Soundwave Orb" is the only exception, utilizing a procedural, non-perfect circle that should animate with liquid-like properties.

## Components

### 1. Main Soundwave Orb
The central anchor. It is a fluid, pill-to-circle shape with a primary background of `#EC4899`. It must feature a persistent breathing animation (scale 1.0 to 1.12). When audio is detected, it should "vibrate" with high-frequency micro-movements.

### 2. Audio Waveforms
Horizontal lines visualizing microphone input. Use 3px wide bars with 2px gaps. Apply a linear gradient from Electric Orchid (`#A855F7`) on the left to Neon Magenta (`#EC4899`) on the right.

### 3. Glassmorphic Control Bar
A floating horizontal dock at the bottom of the screen. 
- **Style:** Background `rgba(18, 18, 26, 0.75)`, 20px blur, 1px solid white border at 8% opacity.
- **Buttons:** Circular buttons within the dock. Active buttons use a solid `#A855F7` fill; inactive/secondary buttons use a `#1F1F2E` outline with `#94A3B8` icons.

### 4. Interactive Chips
Small status indicators (e.g., "AI Processing", "Listening"). Use a pill shape with a subtle background tint of the status color (e.g., 10% opacity Emerald for "Ready") and a 1px solid border of the same color.

### 5. Input Fields
Minimalist styling. Use a dark surface (`#12121A`) with a bottom-only border of `#1F1F2E`. On focus, the border should glow with a 2px Neon Magenta shadow.