# DESIGN.md — Nibras (نبراس) Landing Page

## Overview

Nibras is a Yemeni Arabic-language educational platform landing page. The design is a cinematic, story-driven single page with Arabic RTL layout. It uses a "chapter" narrative structure — each section is labeled "الفصل الأول" (Chapter 1), "الفصل الثاني" (Chapter 2), etc. The overall aesthetic is editorial, bold, and emotionally charged — combining deep crimson reds, warm gold, near-black charcoals and cream/ivory backgrounds.

---

## Brand Identity

**Product name:** نبراس (Nibras)  
**Tagline:** منصة تعليمية رقمية من يوني  
**Direction:** RTL (Right-to-Left) — Arabic first  
**Tone:** Serious, hopeful, humanitarian

### Logo
- White wordmark on dark backgrounds
- Dark version on light backgrounds
- Logo file: `/logos/NABRAS-v2-new.png`

---

## Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary / Brand Red (dark) | Deep Crimson | `#4e0c12` |
| Primary / Brand Red (mid) | Crimson | `#99151f` |
| Primary / Brand Red (light) | Warm Red | `#7f1d1d` |
| Accent / Gold (main) | Warm Gold | `#bf8d34` |
| Accent / Gold (bright) | Golden | `#d4af37` |
| Surface / Cream (light) | Warm Ivory | `#f7f3ed` |
| Surface / Cream (lighter) | Off-white | `#fdfcfb` |
| Dark Surface | Near Black | `#1a1a1a` |
| Dark Surface (mid) | Charcoal | `#1f1f1f` |
| Dark Surface (light) | Dark Gray | `#2d2d2d` |
| Text on dark | White | `#ffffff` |
| Body text | Dark Gray | `#1f1f1f` / `gray-900` |
| Muted text | Medium Gray | `gray-600` / `gray-700` |

**Gradient examples:**
- Hero background: `from-[#4e0c12] via-[#99151f] to-[#7f1d1d]` (diagonal)
- Footer background: same gradient
- Dark section: `from-[#131313] via-[#1f1f1f] to-[#2d2d2d]`
- CTA banner: `from-[#5a0c12] via-[#99151f] to-[#7f1d1d]` (horizontal)

---

## Typography

**Primary font:** Cairo (Google Fonts) — used for all Arabic text  
- Weights: 400, 500, 600, 700, 800, 900  
- Subsets: arabic, latin  

**Display numbers font:** Monospace (for large stats)  
- Applied to large numeric figures only  

**Type scale:**
| Usage | Size |
|-------|------|
| Hero H1 | `text-4xl` → `text-[5rem]` (responsive) |
| Section H2/H3 | `text-3xl` → `text-6xl` |
| Subsection H4 | `text-2xl` → `text-4xl` |
| Body | `text-lg` → `text-xl` |
| Caption / label | `text-sm` → `text-base` |
| Stat numbers | `text-6xl` → `text-[6.5rem]` |

**Chapter labels:** Small all-caps bold text in brand red or gold with letter-spacing, e.g. `الفصل الأول • الواقع`

---

## Spacing & Layout

- Max content width: `max-w-6xl` / `max-w-5xl` centered
- Section vertical padding: `py-20 md:py-28`
- Container horizontal padding: `px-4`
- Grid: 2-column on desktop (`lg:grid-cols-2`), stacked on mobile
- Border radius: `rounded-2xl` (cards), `rounded-3xl` (image containers), `rounded-xl` (buttons/inputs)

---

## Patterns & Textures

Two repeating SVG background patterns applied via CSS:

**`.geo-pattern-dark`** — Hexagonal wireframe pattern  
- Stroke color: white at 8% opacity  
- Used on dark/crimson sections  

**`.geo-pattern-light`** — Same hexagonal pattern  
- Stroke color: crimson `#99151f` at 6% opacity  
- Used on cream/ivory sections  

Both are 70×70px tiles that tile infinitely.

---

## Animations

| Name | Description |
|------|-------------|
| `data-reveal` | Scroll reveal — elements fade up from `translateY(2rem)` to `0`, 0.8s ease-out |
| `data-delay` | Delay variant in ms (e.g. `data-delay="180"`) |
| `marqueeMove` | Infinite horizontal ticker scrolling stats, 28s linear |
| `pulseDot` | Gold dot pulse scale animation, 2.4s ease-in-out, used on map pins |
| `goldPulse` | Gold glow box-shadow pulse on the primary CTA button, 2s |
| Hover lift | Cards lift `-translate-y-2` on hover with shadow transition |

---

## Components

### 1. Hero Section — Full screen
- **Background:** Crimson diagonal gradient + hexagonal dark geo-pattern + two large blurred radial glows (gold top-left, crimson bottom-right)
- **Layout:** 2-column grid — text left, image right
- **Text:** White wordmark logo → H1 in white (bold italic) → body paragraph → two CTA buttons
- **Buttons:** 1 white solid (primary), 1 gold-outlined (secondary)
- **Image:** Rounded `rounded-3xl` with a dark gradient overlay at the bottom + a quote card floating at the bottom edge
- **Scroll indicator:** Bouncing gold dot inside a rounded-border rectangle at the bottom center

### 2. Marquee Stats Banner
- **Background:** Warm cream `#f7f3ed` with top/bottom border in red at 10% opacity
- **Content:** Scrolling ticker of Arabic stats separated by gold bullet `•`
- **Text:** Bold dark gray, medium size

### 3. Reality Stats Section (Chapter 1)
- **Background:** Warm cream + light geo-pattern
- **Layout:** 2-column — left: large stat numbers stacked, right: portrait photo
- **Stats:** Huge mono-font numbers in crimson `#99151f`, separated by thin red dividers
- **Photo:** Rounded `rounded-3xl` with red border at 20% opacity

### 4. Yemen Map Section (Chapter 2)
- **Background:** Near-black gradient + dark geo-pattern
- **Layout:** 2-column — left: text, right: interactive Yemen map in a glassmorphism card
- **Map card:** `rounded-3xl`, `bg-white/5`, `backdrop-blur-sm`, white border
- **Badge:** Frosted glass pill at bottom-left of map showing "+22 محافظة"

### 5. Vision & Mission Section (Chapter 3)
- **Background:** White
- **Layout:** 2-column — left: overlapping photo collage, right: vision/mission cards
- **Photo collage:** 3 images overlapping at different positions using absolute positioning
- **Cards:** `rounded-2xl` with thick right border (`border-r-4`) — red for Vision, gold for Mission
- **Vision card bg:** `#fef2f2` (light red tint)
- **Mission card bg:** `#fdfaf3` (light gold tint)
- **CTA Banner:** Full-width crimson gradient rounded box with bold white quote + gold highlighted phrase

### 6. Student Journey Section (Chapter 4)
- **Background:** Warm cream + light geo-pattern
- **Layout:** Alternating left-right steps (zigzag layout with vertical connecting line on desktop)
- **Step indicator:** Gold horizontal line + label (الخطوة الأولى) centered between lines
- **Images:** `rounded-3xl` cards with hover lift + shadow
- **Connecting line:** 1px vertical crimson line at 10% opacity running through center
- **Step nodes:** Red circles at center of connecting line showing step number

### 7. Impact Cards Section (Chapter 5)
- **Background:** Off-white `#fdfcfb`
- **Layout:** 3-column grid
- **Connector:** Dashed horizontal line connecting all three on desktop; vertical on mobile
- **Card icon:** Nested circles — white outer ring with shadow, inner dot that turns red on hover
- **Hover effect:** Heading turns crimson, background glow appears

### 8. Volunteer Form Section (Chapter 6)
- **Background:** Dark near-black `#1a1a1a` with white text
- **Layout:** 2-column — left: large quote/heading ("صُنع بيوني. مدفوع بالمتطوعين"), right: form card
- **Form card:** Dark glassmorphism — `bg-white/5`, `backdrop-blur-md`, white border at 10% opacity + gold top accent bar (`h-2` gradient)
- **Inputs:** Dark semi-transparent background `bg-white/10`, white text, gold focus ring
- **Submit button:** Solid gold `#bf8d34` → hover darker `#a67a2d`

### 9. Waitlist / CTA Section
- **Background:** Cream gradient `from-[#f7f3ed] to-[#f3ece3]`
- **Layout:** Centered, single column, max-width 2xl
- **Email form:** Input + gold button side by side (`flex-row-reverse` for RTL)
- **Input:** White bg, `rounded-xl`, gold focus border, placeholder in gray-400
- **Button:** Gold with gold-pulse glow animation (`.pulse-gold`)
- **Success state:** Green circle checkmark + thank you message

### 10. Footer
- **Background:** Same crimson gradient as hero + geo-pattern dark + blurred glows
- **Layout:** 3-column flex row — logo+tagline | social icons | copyright
- **Social icons:** White `bg-white/10` circles, hover to `bg-white/20`
- **Text:** White at 60–80% opacity

---

## Buttons

| Variant | Style |
|---------|-------|
| Primary White | `bg-white text-[#99151f] font-bold rounded-xl shadow-xl hover:bg-gray-100 hover:scale-105` |
| Secondary Outline | `border-2 border-[#bf8d34] text-[#bf8d34] rounded-xl hover:bg-[#bf8d34]/10` |
| Gold Solid (CTA) | `bg-[#bf8d34] text-white rounded-xl hover:bg-[#a67a2d]` |
| Gold Pulse (Waitlist) | Gold solid + `goldPulse` box-shadow animation |

---

## Form Design

- Labels: small semibold above input
- Inputs/Selects: `rounded-lg`, `border`, gold focus ring `focus:ring-[#bf8d34]/20`, outline-none
- Error state: red border + small red error text below
- Select: dark bg on dark theme (`bg-[#2a2a2a]`), white bg on light theme
- Textarea: 3 rows, no resize

---

## Glassmorphism Usage

Applied on dark sections (hero, map, footer, volunteer section):
- `bg-white/5` to `bg-white/10` — translucent white surfaces
- `backdrop-blur-sm` to `backdrop-blur-md`
- `border border-white/10` to `border border-white/20`

---

## Responsive Behavior

- Mobile-first — stacked single column on small screens
- Breakpoint flip to 2-column at `lg:` (1024px)
- Text size scales up at `md:` and `lg:`
- Journey steps alternate left/right on desktop, stack vertically on mobile
- Impact connector line is horizontal on desktop, vertical on mobile
