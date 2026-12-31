# A Little Bloom for Lilian Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete, static, mobile-first New Year 2027 greeting experience for Lilian, matching the supplied PRD.

**Architecture:** A Vite React/TypeScript single-page experience renders all eight sections from a central content module. Focused components own the envelope, R3F bouquet with fallback, flower meanings, appreciation, letter, wishes, closing, navigation, and optional audio; shared motion and scroll setup is isolated in hooks/utilities.

**Tech Stack:** Vite, React, TypeScript, Tailwind CSS, Three.js, React Three Fiber, Drei, `@react-three/postprocessing`, GSAP, Lenis, Lucide React, Howler.js, clsx, tailwind-merge.

**Spec:** `docs/superpowers/specs/2026-12-31-a-little-bloom-design.md` and `PRD.md`

## Global Constraints

- Static frontend only; no backend, database, authentication, or default tracking.
- Use every mandatory library from `PRD.md` for its stated purpose.
- Preserve the eight sections and all supplied copy; letter content is editable from one configuration file.
- Support phone layouts from 320px, touch, keyboard, reduced motion, and a non-WebGL fallback.
- Audio is optional, starts only after user action, and has play/pause, mute, and volume controls.
- Deployment is out of scope for this pass; the user selected a local static build only.
- Do not assume a production GLB, image pack, or licensed audio asset exists.
- Do not commit: the workspace is not currently a Git repository.

## Review Focus

- At 320px, long copy and the wish grid must not create horizontal overflow; verify at 320px and 390px.
- With `prefers-reduced-motion: reduce`, reveal effects must not hide or delay any content; verify the full page and envelope.
- When WebGL is unavailable, the bouquet fallback and its caption must remain visible; block WebGL before app load and inspect the section.
- Before audio is explicitly started, playback must remain silent; then test play, pause, mute, and volume.
- With keyboard-only input, open/skip, navigation, cards, and replay must be reachable and operable with visible focus.

---

### Task 1: Create the Vite application shell

**Files:**
- Create: `package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`
- Create: `src/main.tsx`, `src/App.tsx`, `src/index.css`, `README.md`

**Interfaces:**
- Produces `src/App.tsx` as the page composition root and `src/index.css` as the Tailwind entry and token layer.
- Adds all mandatory dependencies from the PRD; do not add a competing 3D, animation, or scrolling library.

- [ ] Scaffold React + TypeScript with Vite and Tailwind, document `npm run dev` and `npm run build`.
- [ ] Render a semantic page root with eight section anchors and the PRD's palette/type tokens as the responsive baseline.
- [ ] Run `npm run build`; expected: Vite emits static assets without TypeScript or CSS errors.

### Task 2: Add shared content and opening journey

**Files:**
- Create: `src/content/messages.ts`
- Create: `src/components/EnvelopeOpening.tsx`, `src/components/HeroSection.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- `messages.ts` exports typed `opening`, `hero`, `appreciation`, `letter`, `flowers`, `wishes`, and `closing` content.
- `EnvelopeOpening` receives `onOpen(): void`; its Open and Skip actions both reveal/navigate without hiding downstream content.
- `HeroSection` receives the hero copy and bouquet region.

- [ ] Put every supplied personal message, flower meaning, and wish in `messages.ts`; preserve copy verbatim.
- [ ] Implement the initial envelope, opening animation trigger, skip path, and hero reading order with semantic controls.
- [ ] Browser-check that open and skip both reach the hero, that the letter already exists in the document, and that keyboard activation works.

### Task 3: Build the bouquet and resilient fallback

**Files:**
- Create: `src/components/bouquet/BouquetCanvas.tsx`, `src/components/bouquet/BouquetScene.tsx`, `src/components/bouquet/BouquetFallback.tsx`
- Create: `src/components/bouquet/flowers.tsx`
- Modify: `src/components/HeroSection.tsx`

**Interfaces:**
- `BouquetCanvas` owns the R3F Canvas, adaptive DPR, visibility/performance behavior, Drei controls, and postprocessing.
- `BouquetScene` composes `Gerbera`, `Tulip`, `Sunflower`, and `Rose` meshes with leaves, wrapping, and ribbon from `flowers.tsx`.
- `BouquetFallback` exposes a labeled 2D bouquet and reset-free static description when WebGL is unavailable.

- [ ] Model the four recognizable flowers and wrapping from optimized procedural geometry; keep the rose visually central.
- [ ] Add touch/pointer rotation, initial three-quarter view, reset control, subtle idle movement, and restrained Bloom/Vignette.
- [ ] Catch WebGL/render setup failure and show the fallback without hiding the caption or page content.
- [ ] Browser-check rotation, reset, fallback by blocking WebGL, and mobile scroll gesture behavior.

### Task 4: Add meanings, appreciation, and the complete letter

**Files:**
- Create: `src/components/FlowerMeaning.tsx`, `src/components/AppreciationSection.tsx`, `src/components/LoveLetter.tsx`
- Modify: `src/App.tsx`, `src/content/messages.ts`

**Interfaces:**
- Each section consumes only its corresponding typed content export.
- Flower cards use native buttons for tap/keyboard feedback; meaning text is present without hover.
- `LoveLetter` renders all paragraphs at natural height and reads its entire text from `messages.ts`.

- [ ] Implement all four flower meanings and their responsive editorial arrangement.
- [ ] Add the complete supplied 2026 appreciation and letter copy with paper/letter styling.
- [ ] Browser-check the full text at 320px and 390px, card activation by touch/keyboard, and no content clipping.

### Task 5: Add independent wishes, closing, navigation, and audio

**Files:**
- Create: `src/components/WishCards.tsx`, `src/components/ClosingSection.tsx`, `src/components/SiteNavigation.tsx`, `src/components/AudioControl.tsx`
- Create: `src/lib/audio.ts`, `public/audio/ambient-loop.wav`
- Modify: `src/App.tsx`, `src/content/messages.ts`

**Interfaces:**
- Wish cards each own an independent `isOpen` state; activation toggles only that wish and does not depend on order.
- `SiteNavigation` links to section IDs and accepts a replay callback.
- `audio.ts` exports a Howler-backed player API for play, pause, mute, volume, and current state; source is a locally authored ambient loop.
- `AudioControl` exposes labeled keyboard-operable controls and starts silent.

- [ ] Add all twelve wishes with touch-sized controls and responsive two-column/single-column layout.
- [ ] Add the closing message and replay behavior that returns to the unopened experience.
- [ ] Generate a short original quiet ambient loop; wire actual Howler play/pause/mute/volume controls without autoplay.
- [ ] Browser-check independently opening any wish, replay, all audio controls, and no sound before user activation.

### Task 6: Orchestrate motion, scrolling, and final verification

**Files:**
- Create: `src/hooks/useReducedMotion.ts`, `src/hooks/useExperienceMotion.ts`, `src/lib/scroll.ts`, `src/lib/utils.ts`
- Modify: `src/App.tsx`, `src/index.css`, and focused section components

**Interfaces:**
- `useReducedMotion()` returns the live `prefers-reduced-motion` preference.
- `scroll.ts` creates Lenis only when motion is allowed and synchronizes its RAF with GSAP ScrollTrigger; cleanup kills both.
- `utils.ts` exports `cn(...inputs: ClassValue[]): string` using clsx and tailwind-merge.
- `useExperienceMotion` owns GSAP section reveal lifecycle and cleans all timelines/triggers on unmount.

- [ ] Use GSAP for the envelope and section reveals; make content visible by default and reduce/disable animation when requested.
- [ ] Integrate Lenis with ScrollTrigger and keep browser-native scrolling when reduced motion is enabled.
- [ ] Run `npm run build`, then browser-check at 320×568, 375×812, 390×844, 430×932, 768×1024, 1366×768, and 1440×900.
- [ ] Check console errors, horizontal overflow, focus visibility, semantic headings/labels, reduced motion, WebGL fallback, and the complete eight-section journey.

## Self-review

- **Spec coverage:** The six tasks cover setup, all eight sections, copy editing, all required libraries, 3D interaction/fallback, audio, motion, responsiveness, accessibility, and functional verification. Public deployment is excluded by the user's `build_only` choice.
- **Step scan:** Each task has a bounded implementation outcome and a concrete build or browser check.
- **Type consistency:** Shared content is typed and passed to focused components; navigation and audio APIs are defined before their consumers.
- **Review focus:** All five high-risk conditions have explicit browser checks in the owning tasks.
- **Proportion:** The plan groups related sections while preserving the bouquet and cross-cutting motion as separately reviewable work.
