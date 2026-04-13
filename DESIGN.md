# Design System: Lumina Arquitectura & Diseño

## 1. Visual Theme & Atmosphere

The atmosphere is **Refined, Architectural, and Warm-Industrial**. The design channels the essence of contemporary Latin American architecture: raw concrete textures softened by warm copper accents and flooded with natural light. The overall density is **Airy with Strategic Weight** — generous whitespace punctuated by bold typographic hierarchy and muted metallic warmth. The aesthetic philosophy is "Less is More, but Make it Warm" — a Mies van der Rohe sensibility infused with Colombian warmth.

The site feels like walking through a perfectly lit concrete gallery space — calm, deliberate, each element placed with precision. Micro-interactions and scroll-triggered reveals add a sense of discovery without overwhelming the visitor.

## 2. Color Palette & Roles

| Descriptive Name | Hex Code | Functional Role |
|---|---|---|
| **Concrete Grey** | `#E8E8E8` | Primary background. Used for main page surfaces, section backgrounds, and neutral canvas areas. Evokes polished concrete. |
| **Snow White** | `#FFFFFF` | Secondary background. Used for cards, modals, overlays, dropdown menus, and elevated content containers. |
| **Night Blue** | `#1A2530` | Primary text color. Used for all readable text, navigation items, headings, and footer content. Deep and authoritative. |
| **Burnished Copper** | `#C68B59` | **Accent color (EXCLUSIVE)**. Reserved strictly for CTA buttons, interactive icons, the custom cursor, active states, hover fills, progress indicators, and decorative accents. This is the "signature" of the brand. |

## 3. Typography Rules

- **Headings Family:** 'Montserrat', sans-serif — Geometric, confident, and modern. Used for all H1, H2, H3 elements and navigation links.
  - **H1:** Semi-Bold (600), large scale, tight letter-spacing (-0.02em)
  - **H2:** Bold (700), medium scale
  - **H3:** Semi-Bold (600), smaller scale
  - **Nav links:** Semi-Bold (600), uppercase with generous letter-spacing (0.1em)

- **Body Family:** 'Open Sans', sans-serif — Clean, highly readable, and slightly soft. Used for paragraphs, descriptions, form labels, and secondary text.
  - **Body text:** Regular (400)
  - **Subtle/secondary:** Light (300)

- **Character:** The typographic pairing creates a contrast between the geometric authority of headings and the approachable warmth of body copy.

## 4. Component Stylings

* **Buttons:** Sharp, squared-off edges (border-radius: 2px). Default state: transparent background with Night Blue (#1A2530) border and text. Hover state: Burnished Copper (#C68B59) fill with Snow White (#FFFFFF) text, plus an arrow icon (→) that slides 5px right. Transition duration: 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94).
* **Cards/Containers:** Sharp squared edges (border-radius: 0). Snow White (#FFFFFF) background. No visible shadows — separation achieved through color contrast and generous padding. Whisper-soft border (1px solid rgba(26,37,48,0.08)) for subtle definition.
* **Inputs/Forms:** Borderless top/sides — only a thin bottom stroke (border-bottom: 1px solid rgba(26,37,48,0.3)). Transparent background. On focus, the bottom stroke transitions to Burnished Copper (#C68B59). Labels float above in Light (300) weight.
* **Navigation:** Fixed top bar, transparent background that becomes Snow White on scroll. Links in Night Blue, active/hover state underlined with Burnished Copper.

## 5. Layout Principles

- **Whitespace Strategy:** Generous and deliberate. Sections separated by 120px–160px vertical padding. Content containers max-width of 1400px, centered.
- **Grid System:** CSS Grid with 12-column base. Asymmetric layouts preferred for editorial feel. Service panels use full-width accordion/expand patterns.
- **Depth Model:** Flat design philosophy. No heavy drop shadows. Depth communicated through layering (z-index), parallax motion, and color contrast rather than shadow elevation.
- **Responsive Breakpoints:** Desktop-first with graceful tablet (768px) and mobile (480px) adaptations.
