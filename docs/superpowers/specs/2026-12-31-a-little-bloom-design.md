# A Little Bloom for Lilian — Design

## Intent

Build the static New Year 2027 digital gift described in `PRD.md` for Lilian. It should feel personal and sincere, celebrate her perseverance through 2026, and offer hopes for a kinder year without asking for a response or creating an obligation. The bouquet is the visual center; the letter is the emotional center.

## Goals

- Deliver all eight sections and the supplied copy: opening, greeting, bouquet, flower meanings, 2026 appreciation, letter, twelve wishes, and closing.
- Make the mobile journey complete, legible, touch-friendly, and accessible without animation, audio, hover, or WebGL.
- Provide an interactive four-flower 3D bouquet, fallback artwork, optional user-controlled audio, envelope opening, wish-card interaction, smooth navigation, and replay.
- Keep all personal message content editable in one configuration module.
- Use the exact stack and mandatory libraries listed in `PRD.md`.

## Non-goals and anti-goals

- No backend, account, database, tracking, or deployment service setup.
- No invented personal facts, emotional pressure, autoplay audio, or inaccessible interaction.
- No replacement of the supplied copy or visual direction with generic greeting-card content.
- No external production model, image, or music asset is assumed to exist.

## Constraints

- Static Vite, React, TypeScript, and Tailwind frontend; the supplied library list is binding.
- Mobile-first from 320px, semantic and keyboard-operable controls, visible focus, and `prefers-reduced-motion` support.
- Preserve the PRD palette, typography direction, eight sections, content, and romantic botanical dreamscape.
- The PRD names Lilian as both recipient and sender; preserve that identity unless the owner edits the content configuration.
- No GLB or image pack is present. Use procedural R3F geometry for the bouquet and a graceful non-WebGL fallback.
- Deployment is out of scope for this pass: the user selected a local static build only. Public hosting requires a repository or hosting account not available in this workspace.
- Make a short original, quiet ambient loop for the optional Howler.js player; audio must start only after an explicit user action and must never gate the content.

## Approaches

1. **Procedural R3F bouquet with a lightweight fallback — chosen.** Build gerbera, tulip, sunflower, rose, leaves, wrapping, and ribbon as optimized reusable Three.js geometry. This satisfies the required drag/touch interaction now, avoids pretending an absent GLB exists, and leaves room to replace the model later. The fallback stays available when WebGL is unavailable.
2. **Load a supplied GLB.** This would best match the specified florist-level realism, but no model is in the workspace; inventing a dependency on an unavailable asset would leave the central feature broken.
3. **Use a static illustration only.** This is lighter, but fails the specified 3D rotation and touch interaction.

The chosen implementation is an intentional asset-constrained first build, not a claim that procedural geometry equals a professionally authored GLB. It should retain the bouquet's recognizable four-flower composition and remain usable if rendering fails.

## Direction contract

### THESIS

A midnight garden gift opens from a tied envelope and unfolds into a bouquet, a letter, and twelve wishes. Refuse a generic greeting-card page whose effects are unrelated to its content.

### OWN-WORLD

Use the PRD's midnight plum and burgundy night, blush and cream paper, champagne-gold light, dusty-rose petals, botanical green, and soft lavender as named roles. Playfair Display and Cormorant Garamond carry titles and letter moments; DM Sans keeps controls and supporting text clear; a restrained script face is reserved for the signature. Paper, satin, botanical forms, and starlight—not generic glass cards—carry the surfaces.

### STORY

The visitor chooses to open the surprise or skip its motion, then encounters the 2027 greeting and draggable bouquet. Four flowers introduce their wishes; the page pauses to appreciate 2026, gives space to the full personal letter, and offers twelve independently openable wishes before a calm closing and replay. Audio is opt-in and no interaction gates access to the supplied words.

### FIRST VIEWPORT

At phone size, fill the screen with a midnight-plum garden and sparse, low-motion stars. Center a blush envelope tied with a champagne ribbon, with “A Little Something for You,” “A little surprise, made with love,” “For Lilian,” “With love,” and a thumb-sized “Open Your Little Surprise” button. Put “Skip animation” within easy reach. Keep the letter and following content in the document from initial render.

### FORM

seed: none (pinned) — “Design Style: Romantic Botanical Dreamscape” and the PRD's “Opening Screen — A Little Surprise” specify both the visual world and first experience. Honor those words and its named palette, typography, and content; do not apply the unrelated concept-seed roll.

### FINISH

unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Remaining implementation calls

- Use native buttons and links for controls; use local React state for envelope, wish cards, audio, and navigation state.
- Keep a shared content configuration file as the sole edit point for supplied personal messages.
- Reduce decorative effects and rendering effort on small or reduced-motion devices; never hide content behind animation.
- Verify the production build and test rendered layouts at the PRD's stated phone, tablet, laptop, and desktop sizes.
