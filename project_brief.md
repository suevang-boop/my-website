# Project Brief

## 1. Website Concept
<!-- Fill in after Phase 2 — Defining the Project Brief -->

**Website Topic:** Learn Piano Basics — a relaxed, beginner-friendly guide to getting started with piano.

**Why:** I love playing piano and want to create a chill, welcoming space that helps newcomers feel excited and confident about learning.

**Target Audience:** Complete beginners who have never played piano before and want a gentle, low-pressure introduction.

**Visitor Outcome:** Visitors should walk away feeling relaxed, inspired, and equipped with the foundational knowledge to start their piano journey.

**Three Main Sections:**
1. Getting Started — posture, hand position, and first tips for sitting at a piano
2. Music Basics — understanding notes, keys, and how to read simple sheet music
3. Easy First Songs — a few simple songs that beginners can try right away

**Key Highlight:** An embedded audio player so visitors can listen to piano examples and background tracks while they learn.

---

## 2. Visual Plan
<!-- Fill in after Phase 3 — Visual Planning Prompt -->

**Mood and Tone:** Cozy and inviting — like sitting in a warm living room with a piano nearby. Calm, encouraging, never overwhelming.

**Color Palette:**
- Background: Warm Cream `#FFF8F0`
- Primary Text: Deep Espresso `#3D2B1F`
- Brand Color: Dusty Rose `#C4878E`
- Accent: Soft Gold `#D4A574`

**Typography:**
- Heading Font: Cormorant Garamond — elegant, high contrast, classical music engraving feel
- Body Font: Lora — calligraphic warmth, highly readable

**Layout Approach:** Single-page vertical scroll with generous whitespace between sections. Each section gets room to breathe.

**Images & Graphics Style:** Soft, warm-toned photography (hands on keys, close-up piano keys, cozy scenes). Muted/desaturated filter to match the palette.

**Button & UI Style:** Rounded corners, filled with dusty rose, hover shifts to soft gold. Subtle shadow, no harsh edges.

---

## 3. Interaction Specifications
<!-- Fill in after Phase 4 — Interaction Planning & Specification -->

### Interaction 1 — Audio Player Controls
- **Interaction Name:** Audio Player
- **Visitor Action:** Clicks play/pause button and switches between tracks
- **Page Response:** Audio plays or pauses, progress bar updates, track info changes
- **HTML Elements:** `<audio>`, `<button>` (play/pause, next, prev), `<div>` (progress bar), `<span>` (track title)
- **JS Event:** `click`, `timeupdate`, `ended`
- **Function Name:** `togglePlay()`, `switchTrack()`, `updateProgress()`
- **CSS Class Toggled:** `.is-playing`

### Interaction 2 — Smooth Scroll Navigation
- **Interaction Name:** Smooth Scroll
- **Visitor Action:** Clicks a navigation link (e.g., "Getting Started", "Easy Songs")
- **Page Response:** Page glides smoothly to the target section instead of jumping
- **HTML Elements:** `<nav>`, `<a href="#section-id">`
- **JS Event:** `click`
- **Function Name:** `smoothScroll()`
- **CSS Class Toggled:** `.active` (on nav link)

### Interaction 3 — Expand/Collapse Learning Cards
- **Interaction Name:** Card Toggle
- **Visitor Action:** Clicks on a topic card header (e.g., "Hand Position", "Reading Notes")
- **Page Response:** Card expands to reveal detailed tips; clicking again collapses it
- **HTML Elements:** `<div class="card">`, `<button class="card-header">`, `<div class="card-content">`
- **JS Event:** `click`
- **Function Name:** `toggleCard()`
- **CSS Class Toggled:** `.is-expanded`

### Interaction 4 — Scroll-Triggered Fade-In
- **Interaction Name:** Fade-In on Scroll
- **Visitor Action:** Scrolls down the page
- **Page Response:** Sections gently fade in and slide up as they enter the viewport
- **HTML Elements:** `<section class="fade-in">`
- **JS Event:** `scroll` (with `IntersectionObserver`)
- **Function Name:** `observeSections()`
- **CSS Class Toggled:** `.visible`

---

## 4. Architecture Plan
<!-- Fill in after Phase 5 — Required Files and Architecture Prompt -->

**HTML Structure Plan:**
- `<nav class="navbar">` — fixed navigation with links to each section
- `<header id="hero" class="fade-in">` — title, tagline, intro
- `<section id="getting-started" class="fade-in">` — 3 expand/collapse cards (Posture, Hand Position, First Tips)
- `<section id="music-basics" class="fade-in">` — 3 expand/collapse cards (Reading Notes, Keys & Scales, Sheet Music)
- `<section id="easy-songs" class="fade-in">` — 3 expand/collapse cards (beginner songs)
- `<section id="player" class="fade-in">` — audio player with play/pause, prev/next, progress bar, track title
- `<footer>` — simple sign-off

**CSS Architecture Plan:**
- Reset & Base — box-sizing, margins, padding, smooth scroll
- Typography — Google Fonts import (Cormorant Garamond, Lora), heading/body styles
- Colors & Variables — CSS custom properties (--bg: #FFF8F0, --text: #3D2B1F, --brand: #C4878E, --accent: #D4A574)
- Layout — navbar (sticky), section spacing, max-width container
- Hero — centered text, background, generous padding
- Cards — card container, header button, collapsible content
- Audio Player — player bar layout, buttons, progress bar track & fill
- Buttons — shared styles (rounded, dusty rose, gold hover)
- Interactive States — .is-playing, .is-expanded, .active, .visible

**JavaScript Function Map:**
- togglePlay() — click on play button — starts/pauses audio, toggles icon — .play-btn, <audio>
- switchTrack(direction) — click on prev/next — changes track, updates title — <audio>, .track-title
- updateProgress() — timeupdate on audio — updates progress bar width — .progress-fill
- smoothScroll(e) — click on nav link — scrolls smoothly to target section — target #id
- toggleCard(e) — click on card header — expands/collapses card content — .card-content
- observeSections() — page load — sets up IntersectionObserver — .fade-in sections
- handleIntersect(entries) — scroll into view — adds .visible class — .fade-in to .visible

**Implementation Steps:**
1. Set up HTML skeleton with all sections, IDs, and semantic structure (index.html)
2. Add CSS reset, variables, and typography imports (styles.css)
3. Style layout: navbar, sections, hero (styles.css)
4. Style cards and buttons (styles.css)
5. Style audio player (styles.css)
6. Add fade-in base styles and .visible state (styles.css)
7. Build smoothScroll() and wire up nav links (script.js)
8. Build toggleCard() for expand/collapse (script.js)
9. Build togglePlay(), switchTrack(), updateProgress() (script.js)
10. Build observeSections() with IntersectionObserver (script.js)
11. Test all interactions, polish spacing & responsiveness (all files)
