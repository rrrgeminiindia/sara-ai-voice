# UI Design System: Cyber Audio

A futuristic, premium design system tailored for high-end consumer AI voice interfaces, featuring a high-contrast dark theme with glowing organic voice indicators.

## 🎨 Color Palette

### Base & Backgrounds
*   **Primary Background:** `#0B0B0F` (Rich Onyx Black) — Pure dark void base to maximize neon contrast.
*   **Surface / Card Background:** `#12121A` (Deep Space Violet) — Elevated container layer for UI sections.
*   **Borders & Dividers:** `#1F1F2E` (Cosmic Charcoal) — Subtle separation for clean structuring.

### Accents & Voice States
*   **Primary Wave Accent:** `#A855F7` (Electric Orchid Purple) — Main color for active processing and listening lines.
*   **Secondary Orb Glow:** `#EC4899` (Neon Magenta) — Core energy color representing voice presence, thinking, and emotional inflection.
*   **System Success / Ready:** `#10B981` (Quantum Emerald) — Action complete indicator.

### Typography & Iconography
*   **Primary Text & Active Icons:** `#F8FAFC` (Crisp Platinum) — Maximum readability on pitch-black surfaces.
*   **Secondary Text & Muted Icons:** `#94A3B8` (Starlight Gray) — Secondary context and metadata tracking.

---

## 📱 Component Specifications

### 1. Main Soundwave Orb (Central Node)
The core visual anchor that pulses dynamically as the AI speaks or listens.
*   **Shape:** Fluid, non-perfect procedural circle.
*   **Base Styling:** Background color `#EC4899` with a multi-layered box-shadow ring.
*   **Glow Effect (CSS Drop Shadow):** `0 0 40px rgba(236, 72, 153, 0.6), 0 0 80px rgba(168, 85, 247, 0.3)`
*   **Animation State:** Micro-scale bouncing loops scaled between `1.0` and `1.12` linked directly to real-time audio amplitudes.

### 2. Audio Waveforms (Live Feed)
Horizontal visualizer streams indicating microphone pickup.
*   **Style:** Rounded vector path tracks.
*   **Color Fill:** Linear gradient from `#A855F7` to `#EC4899`.
*   **Thickness / Gap:** `3px` width lines with a `2px` transparent gap between individual bars.

### 3. Glassmorphic Control Floating Bar
The bottom anchor house holding quick utility toggles (Mute, End Call, Speaker).
*   **Background:** `rgba(18, 18, 26, 0.75)`
*   **Backdrop Filter:** `blur(20px)`
*   **Border:** `1px solid rgba(248, 250, 252, 0.08)`
*   **Active Button State:** Filled with `#A855F7` with white icon overlay.
*   **Inactive Button State:** Outlined with `#1F1F2E` with `#94A3B8` icon overlay.

---

## 🚀 Stitch Design Prompt Template

Copy and paste the string block directly into the Google Stitch vibe console layout:

```text
Generate a futuristic space-inspired dark mode mobile UI with a glowing magenta audio sphere and orchid purple voice waveforms. Use a rich onyx black background (#0B0B0F). Ensure typography uses crisp platinum (#F8FAFC). Center a massive organic fluid glowing orb in the middle of the screen with neon magenta and electric purple aura gradients, showing trailing digital sound waves running horizontally beneath it. Add a bottom glassmorphic floating control dock containing minimal call control round buttons.
```
