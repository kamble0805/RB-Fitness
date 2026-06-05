# AURA ATHLETIC CLUB: PROJECT & CONTENT SYSTEM GUIDE
This document is a comprehensive design, architecture, and content blueprint for the **Aura Athletic Club** web application. Feed this guide to your AI agent to enable it to generate new pages, components, layouts, and copy that perfectly align with the existing project structure and brand identity.

---

> [!WARNING]  
> **DESIGN SYSTEM MISMATCH NOTICE**  
> The file `design-system/aura-athletic-club/MASTER.md` contains outdated placeholder variables (e.g., orange colors, Barlow fonts). **Do not follow it.**
> Instead, strictly adhere to the implemented styles defined in `src/index.css` and detailed in this guide (OLED black, premium bronze, Syne, Cormorant Garamond, Inter).

---

## 1. Project Concept & Mood
Aura Athletic Club is a **private, ultra-luxury, high-performance sports and recovery club**. The aesthetic is a fusion of **Nike high-performance, Apple minimalism, and luxury private wellness**.

*   **Theme:** Premium Dark Mode (OLED Black)
*   **Tone:** Scientific yet highly exclusive, editorial, commanding, and premium.
*   **Key Concepts:** Human optimization, biomechanical profiling, medical-grade recovery, cellular restoration, cohort-based enrollment.

---

## 2. Technical Stack
When creating new components or pages, the code must align with this tech stack:

*   **Framework:** React 19 (TypeScript) + Vite
*   **Styling:** Tailwind CSS v4
*   **Animations:** Framer Motion (micro-interactions & scroll entry) + GSAP with ScrollTrigger (pin scroll & complex timelines)
*   **Scroll Mechanics:** Lenis (smooth scrolling)
*   **Icons:** Lucide React (`lucide-react`)
*   **Font Integration:** Loaded via `@import` in `index.css` from Google Fonts.

---

## 3. Styling & Token System (Tailwind v4)
All styling must strictly use the custom theme tokens declared in `src/index.css`:

### A. Color Palette
| Token | Value | Hex/CSS | Purpose |
| :--- | :--- | :--- | :--- |
| `bg-dark-bg` | `--color-dark-bg` | `#050505` | Primary background color |
| `bg-oled-black` | `--color-oled-black` | `#000000` | High-contrast deep blacks (footers, hero bases) |
| `text-bronze` / `bg-bronze` | `--color-bronze` | `#C5A880` | Core brand color (Luxury bronze) |
| `text-bronze-light` | `--color-bronze-light` | `#E5C59E` | Soft hover states for bronze elements |
| `text-bronze-dark` | `--color-bronze-dark` | `#A48660` | Muted/darker gold borders and text |
| `text-gold` | `--color-gold` | `#D4AF37` | Premium highlight highlights |
| `text-accent-red` | `--color-accent-red` | `#FF3B30` | Alert borders / validation errors |
| `bg-white/[0.01]` | `rgba(255, 255, 255, 0.01)` | - | Glassmorphism card backgrounds |
| `border-white/5` | `rgba(255, 255, 255, 0.05)` | - | Glassmorphism borders |

### B. Typography Pairings
Every block of text must utilize one of these three semantic font families:
1.  **Heading Font (`font-heading` - Syne):** Used for massive, loud, bold headers. Always in uppercase, narrow leading (`leading-none`), and tight tracking (`tracking-tight` or `tracking-tighter`).
2.  **Serif Font (`font-serif` - Cormorant Garamond):** Used for luxury descriptions, subtitles, quote markers, and italic statements. Gives the site an editorial, Awwwards-winning look.
3.  **Sans Font (`font-sans` - Inter):** Used for functional UI elements, labels, buttons, cards, forms, and technical metrics. Often uppercase with wide tracking (`tracking-widest` or `tracking-[0.2em]`).

### C. Custom Tailwind Utilities
Apply these custom classes for visual harmony:
*   **Floating Navigation:** `.glass-nav` — Blur `20px`, translucent black background, thin bottom border.
*   **Luxury Cards:** `.glass-card` — Blur `12px`, subtle border, 400ms transition. Hovers scale slightly and shift border color to bronze.
*   **Aura Outline Text:** `.text-stroke` — Text color transparent, thin white stroke. On hover, shifts to bronze.
*   **Grid Overlay:** `.grid-overlay` — Transparent repeating grid line background.
*   **Atmospheric Glow:** `.glow-gold` — Box shadow using `rgba(197, 168, 128, 0.15)` with large blur radii.
*   **Background Spotlights:** Large absolute divs with `bg-bronze/5` and `blur-[120px]` placed behind content.

---

## 4. Current Site Architecture (Page Anatomy)
The homepage (`src/App.tsx`) is structured as a single-page immersive journey:

```mermaid
graph TD
    A[SmoothScroll: Lenis] --> B[Navbar: Floating Glassmorphism]
    A --> C[Hero: Cinematic Intro Video/Image]
    A --> D[BentoShowcase: Core Pillar Grid]
    A --> E[HorizontalExperience: GSAP Scroll Journey]
    A --> F[MembershipPlans: Pricing & Tiers]
    A --> G[Footer: Editorial Navigation]
    B --> H[CheckoutModal: Step-by-Step Application]
    F --> H
```

### Component Details:
1.  **[Navbar.tsx](file:///c:/Users/Shubham/OneDrive/Desktop/personal/projects/clients/rb/src/components/Navbar.tsx):** Floating capsule navigation containing links to "The Club", "Experience", "Amenities", "Membership". Features scroll-based glass activation and a desktop-to-mobile overlay transition.
2.  **[Hero.tsx](file:///c:/Users/Shubham/OneDrive/Desktop/personal/projects/clients/rb/src/components/Hero.tsx):** High-contrast header ("REDEFINE THE LIMITS"), background image with a Ken Burns slow-scale entry, luxury subtitle paragraph, scroll indicator, and actions calling the signup reservation flow.
3.  **[BentoShowcase.tsx](file:///c:/Users/Shubham/OneDrive/Desktop/personal/projects/clients/rb/src/components/BentoShowcase.tsx):** A responsive grid displaying 4 core spaces: Olympic Strength Floor, Biomedical Profiling, Olympic Coaches, and Medical Recovery Suite. Uses dynamic cards that scale and glow.
4.  **[HorizontalExperience.tsx](file:///c:/Users/Shubham/OneDrive/Desktop/personal/projects/clients/rb/src/components/HorizontalExperience.tsx):** A GSAP ScrollTrigger timeline pinning the viewport while the user scrolls through 4 horizontal segments: Architectural Sanctum, Biomechanical Rigor, Cellular Restoration, and Elite Club Fellowship.
5.  **[MembershipPlans.tsx](file:///c:/Users/Shubham/OneDrive/Desktop/personal/projects/clients/rb/src/components/MembershipPlans.tsx):** Displays three membership options (Club - $220/mo, Sanctuary - $380/mo, Aura Elite - $750/mo). Contains custom list items with checks and a notification explaining membership caps (cohort onboarding).
6.  **[CheckoutModal.tsx](file:///c:/Users/Shubham/OneDrive/Desktop/personal/projects/clients/rb/src/components/CheckoutModal.tsx):** An interactive multi-step checkout reservation. 
    *   *Step 1:* Choose Upgrades (Meal prep, DNA tests, Priority support).
    *   *Step 2:* Contact information form with errors.
    *   *Step 3:* Custom premium digital membership card containing a randomized invitation ID (e.g. `AURA-123456-X`) and scheduling details.
7.  **[Footer.tsx](file:///c:/Users/Shubham/OneDrive/Desktop/personal/projects/clients/rb/src/components/Footer.tsx):** Minimal layout including a newsletter subscription ("Receive Briefings"), operational hours, location flags (NY, LA, London), and a massive signature watermark `AURA ATHLETICS`.

---

## 5. Content & Copywriting Guidelines

### A. Tone and Voice
*   **Scientific and High-Performance:** Focus on biological metrics, bio-mechanical precision, cellular health, performance markers, and clinical diagnostics. Do not say "feel good"; say "cortical regulation" or "cellular repair".
*   **Exclusive and Restrained:** Aura is not for everyone. The copy should feel like a privilege to read. Avoid desperate sales phrases like "Sign up today for a 10% discount!". Instead use: "Apply for access", "Secure your reservation", "Strictly limited cohorts".
*   **Cinematic and Atmospheric:** Create imagery through words. Write short, impactful phrases.

### B. Font Pairing Guidelines
*   **Title/Header (Syne):** Focus on strong, active verbs. (e.g., `OPTIMIZE`, `RECONSTRUCT`, `EXPEDITE`, `SURPASS`).
*   **Body Copy (Cormorant Garamond):** Always write in the third-person or collective first-person ("we"). Maintain an elegant, descriptive flow. Use italics for emotional weight.
*   **Labels/Technical specs (Inter):** Keep them factual, uppercase, and wide-spaced.

### C. Active Vocabulary Roster
Use these words when generating copy to maintain consistency:
*   **Strength & Diagnostics:** *Biomechanical, Periodization, DXA Scan, VO2 Max, Cellular Hydration, Keiser Pneumatic, Velocity Training, Kinetic Outputs, Neural Recruitment.*
*   **Recovery & Spa:** *Thermal Suites, Hyperbaric, Cryotherapy (-110°C), Ozone-infused, Infrared Light, Cortical Stress, Cellular Restoration, Rejuvenation.*
*   **Lifestyle & Fellowship:** *Sanctuary, Cohort, Concierge, Culinary Chef Prep, Oxygen Bar, Bespoke Wellness, Privileged Access, Closed Circle.*

---

## 6. Coding & UI Anti-Patterns
Ensure your AI agent checks its output against these rules:
*   ❌ **No Emojis:** Do not use emojis as icons. Always use SVGs or React icons (`lucide-react`).
*   ❌ **No Default CSS Colors:** Never use basic Tailwind colors (`bg-red-500`, `bg-blue-600`). Use the custom theme color palette.
*   ❌ **No Hard Borders:** Avoid dividing sections with stark lines. Use whitespace or very low-opacity dividers (`border-white/5`).
*   ❌ **Interactive Cursor:** All clickable elements, inputs, and custom cards must have `cursor-pointer`.
*   ❌ **Animations Requirement:** No state changes should happen instantly. Hover, modal, and menu toggles must have transitions between `150ms` and `400ms`.
*   ❌ **Layout-Shifting Transitions:** Avoid transitions that modify layout sizing (e.g., padding/margins on hover) because they cause visual jumps. Use scale transforms, translate-y, and opacity shifts instead.

---

## 7. Master AI Agent Prompt (Copy-Paste)
When you instruct your AI agent to create code, features, or copy for this website, copy-paste the box below:

```text
You are an expert Frontend Developer and Brand Strategist. You are working on the "Aura Athletic Club" luxury fitness project.

### Core Stack
- React 19 (TypeScript), Vite, Tailwind CSS v4, Framer Motion, GSAP (ScrollTrigger), Lenis.

### Brand Aesthetic
- Luxury, editorial, cinematic, dark mode.
- Color Tokens: Dark Bg (#050505), OLED Black (#000000), Bronze Accent (#C5A880), Gold Accent (#D4AF37), Crimson alert (#FF3B30).
- Typography Pairings:
  * Headers: Syne (uppercase, font-heading, extra bold, tracking-tight, leading-none)
  * Editorial Subtitles: Cormorant Garamond (italic, font-serif, light, descriptive)
  * UI/Metadata labels: Inter (uppercase, font-sans, tracking-widest, bold)

### Coding & UI Rules
1. Never use standard emojis. Always use Lucide icons.
2. All interactive elements must have the `cursor-pointer` class.
3. Every hover state or appearance change must have a smooth transition (150ms to 400ms).
4. Do not use stark borders. Use very light background borders (`border-white/5` or `border-white/10`) with `.glass-card` gradients.
5. All new components must be responsive (mobile-first, stacking grids on small viewports).

### Copywriting Tone
- Avoid generic gym marketing. Use scientific, high-performance, exclusive vocabulary (e.g., "cellular restoration", "biomechanical profiling", "periodized tracking", "limited cohorts", "concierge").

### Task Instructions
Please create a new component or page section matching the architecture above. Output clean TSX and Tailwind code. Reference existing colors and fonts. Do not use outdated orange color variables or Barlow fonts. Ensure all imports are resolved correctly.
```
