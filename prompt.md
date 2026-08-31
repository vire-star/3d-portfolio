# Prompt: Purple-Themed Portfolio Website with Hero UI + Cursor-Controlled Frame Sequence (Vanilla HTML/CSS/JS)

Copy everything below into your local AI coding tool.

---

## Task

Build a complete, visually polished **personal portfolio website front page** using **plain HTML, CSS, and JavaScript only** — no frameworks (no React, Vue, Next.js), no build tools, no bundlers, no external JS animation libraries. It must run directly in a browser from a single `index.html` file (plus a `frames/` folder of images and optionally linked `style.css` / `script.js`), openable via a simple local server or Live Server extension.

Treat this as a **portfolio site**, not a generic product landing page — the tone, copy placeholders, and layout choices should reflect someone showcasing their own work, skills, and identity (think: a developer/designer/creator's personal site), not a SaaS product pitch.

The page has two parts:
1. A **beautifully designed top section (hero/header area)** in a **purple color theme** — real UI design, not a placeholder.
2. Below or behind it, a **full-screen cursor-controlled character frame sequence** (explained in detail below), which is the main interactive centerpiece of the page.

## Overall theme: Purple

The entire page's visual identity should be built around a **purple color palette**. Specifics:

- Use a **dark background** (near-black or deep charcoal, e.g. `#0d0a12` / `#120c1c`) as the base canvas — purple themes read best on dark backgrounds, and it will also make the character frame sequence look cinematic.
- Pick **one primary purple accent** (e.g. a vivid violet like `#8b5cf6` or `#a855f7`) for buttons, links, highlights, and glow effects.
- Optionally add **one secondary tone** — a deeper purple/indigo (e.g. `#4c1d95`) for gradients, section backgrounds, or borders — and/or a soft pink-purple (e.g. `#c084fc`) as a tertiary highlight, so the palette has depth instead of being one flat color.
- Use **subtle gradients** (e.g. deep purple to near-black, or violet to indigo) behind the hero text or as a background wash — tasteful, not overwhelming.
- Text should stay high-contrast and readable: off-white/light gray for body text, pure white or light lavender for headings, with the purple reserved for accents, not large text blocks.
- A soft **glow/blur effect** (CSS `box-shadow` or `filter: blur()` on a pseudo-element) behind the CTA button or headline is welcome for a premium feel — keep it subtle, not neon.

---

## Part 1 — Hero / Top UI Section

Design a clean, modern, premium **portfolio hero section** at the top of the page, styled entirely within the purple theme defined above, following this exact layout structure:

- **Layout**: a **split hero layout** with the character frame sequence canvas centered and taking up the full height of the hero as the visual centerpiece, and text content split into **two separate blocks — one on the left, one on the right** — sitting at roughly the same vertical height (middle of the viewport), on either side of the character, not overlapping it.
  - **Left block**: a short heading (2 lines max, e.g. "New Modern Portfolio" style — but written as a personal portfolio headline, not company copy), a brief 2-3 line supporting paragraph in muted lavender/gray, and **two buttons side by side**: one filled purple primary button (e.g. "View work") and one outlined/ghost button next to it (e.g. "Learn more") with a subtle border and hover fill.
  - **Right block**: a second short heading (e.g. "Let's connect" / "Work with me" style, 1-2 lines), a brief 1-2 line supporting paragraph, and **one filled purple button** (e.g. "Contact me" / "Hire me").
  - Both text blocks should be vertically centered relative to the character, sitting in the empty space to the left and right of it — leave the vertical strip where the character appears completely clear of text.
- **Navigation bar** at the very top, laid out in three zones: **logo/name on the far left**, a **pill-shaped nav menu centered** at the top (rounded/capsule background, containing 2-3 links such as "Home" and a dropdown-style link like "Projects ▾"), and **two circular icon buttons on the far right** (e.g. a search icon and a menu/hamburger icon), each in a small rounded-square or circular purple-tinted button. Nav bar background should be transparent so the character sequence shows through behind it.
- **Footer bar** pinned near the bottom of the hero: **copyright text on the far left** (e.g. "© Your Name — Portfolio") and **social icons on the far right** (e.g. simple text or icon links like "GH · LI · TW · IG" for GitHub, LinkedIn, Twitter/X, Instagram), both in small, muted lavender/gray text.
- **Visual hierarchy**: headings in both left and right blocks should be readable but modest in size — bold, moderately large, not oversized — since there are two text blocks sharing the screen with the character. Supporting paragraphs smaller and lighter still.
- **Typography**: use a clean Google Font (linked via `<link>` tag) — pick something that fits a creative portfolio feel (e.g. Poppins, Sora, or Space Grotesk for headings, paired with Inter for body text) — not the default browser serif/sans fallback. An italic style on headings (like the reference layout) is a nice touch if it fits the chosen font.
- **Responsiveness**: on smaller screens, stack the layout vertically — nav bar first, then the character canvas, then the left text block, then the right text block, then the footer — using CSS media queries. Buttons should remain easy to tap (adequate padding, not shrunk too small).
- **Smooth micro-interactions**: subtle CSS transitions on hover states (buttons, links, nav icons) — nothing jarring, no heavy animation libraries needed, pure CSS `transition` is enough.

This hero section sits above (or frames) the interactive character section — decide a layout where both feel like one cohesive page, not two unrelated blocks stitched together. For example: hero content overlaid on top of the character canvas with a gradient/overlay for text readability, or hero as its own section followed by the character section below it. Pick whichever produces a cleaner visual result and briefly explain your choice.

---

## Part 2 — Cursor-Controlled Frame Sequence (main interactive section)

## Background / Concept

I recorded a video and exported it into a sequence of individual frame images (e.g. `frame_0000.jpg`, `frame_0001.jpg`, ... `frame_0099.jpg`). In the video, a character is centered in the frame and turns their head from looking left to looking right over the course of the sequence.

This is the same concept as scroll-jacking effects seen on sites like Apple's product pages — where scrolling the page scrubs through a sequence of images to fake video playback — except here the trigger is **horizontal mouse cursor position**, not scroll position. When the user moves their mouse to the left side of the screen, the character should appear to look left (early frames). When the cursor moves to the right side of the screen, the character should look right (later frames). Moving the cursor anywhere in between should show the proportionally corresponding frame.

## Functional requirements

1. **Preload all frame images** before the sequence becomes interactive:
   - Loop from `0` to `frameCount - 1`, constructing each image URL from a configurable pattern (e.g. `frames/frame_${index}.jpg`, zero-padded).
   - Track load progress and drive the **loading experience** described below.
   - Handle image load errors gracefully (log to console, don't crash the page).

## Loading experience (make this a designed moment, not an afterthought)

Since all frames must preload before the interaction works, treat the loading screen as part of the portfolio's first impression — this is the very first thing a visitor sees. Design it with the same purple theme and level of polish as the hero. Specifically:

- **Full-screen overlay** covering the whole viewport on top of everything else, dark purple/near-black background, centered content, fades out smoothly (CSS `opacity` + `transition`, ~0.5-0.8s) once loading completes — don't just hard-hide it with `display: none` instantly.
- **Real percentage progress**, driven by actual images loaded (`loadedCount / frameCount`), not a fake timed animation — the number and any progress bar must reflect true load state.
- **A visual progress indicator** — implement one of these (pick whichever you think looks best, or combine two):
  - A thin horizontal progress bar with a glowing purple fill that grows smoothly (`width` transition or `transform: scaleX()` for better performance) as frames load.
  - A circular/radial progress ring drawn with SVG `stroke-dasharray`/`stroke-dashoffset`, purple stroke, animating as the percentage increases.
- **Animated percentage counter**: the number itself should count up smoothly rather than jumping in large steps — interpolate the displayed number toward the real percentage each frame (small lerp, same technique as the frame smoothing) so it feels fluid even if frames load in bursts.
- **A subtle ambient animation** while waiting, so the screen doesn't feel static — choose one:
  - A soft pulsing purple glow/orb behind the percentage text (`@keyframes` scaling opacity and size slowly).
  - A few floating/drifting particles or soft blurred purple dots moving slowly in the background.
  - A slowly rotating or breathing ring around the progress circle.
- **Loading copy**: short, personal, on-brand text above/below the percentage (e.g. "Loading experience..." or "Bringing things to life..."), styled in light lavender, small and secondary to the percentage number.
- **Graceful entrance after load**: once loading hits 100%, don't just snap to the hero — fade the overlay out while the hero content fades/slides in slightly (small `translateY` + `opacity` transition), so the transition into the site feels intentional.
- Keep all of this in pure CSS animations/transitions plus small JS to update values — no animation libraries.

2. **Canvas-based rendering**: Use an HTML `<canvas>` element (not an `<img>` tag) to draw the current frame. This is required because canvas gives per-frame control needed for the cover-fit scaling below and avoids flicker from swapping `<img src>`.

3. **Cursor-to-frame mapping**:
   - Listen for `mousemove` on the window.
   - Compute `ratio = event.clientX / window.innerWidth`, clamped between `0` and `1`.
   - Map that ratio to a frame index: `targetFrame = ratio * (frameCount - 1)`.
   - Cursor at the far left of the screen → frame 0 (character looking left). Cursor at the far right → last frame (character looking right).

4. **Smooth interpolation (lerp)**: Don't snap directly to the target frame — animate `currentFrame` toward `targetFrame` every frame using linear interpolation, driven by `requestAnimationFrame`, so fast mouse movements produce a smooth glide between frames rather than an abrupt jump. Make the smoothing/easing factor an easily adjustable constant at the top of the script.

5. **Cover-fit image drawing**: When drawing each frame onto the canvas, scale and crop the image so it fully covers the canvas area without stretching or distorting (same behavior as CSS `background-size: cover`), regardless of the canvas's aspect ratio versus the image's aspect ratio.

6. **Responsive canvas**: The canvas should resize to fill its container and recompute its drawing dimensions on window resize, without requiring a page reload.

7. **Mobile / touch support**: Since there is no mouse cursor on touch devices, also listen for `touchmove` and map the touch point's horizontal position the same way as `mousemove`, so the effect still works by dragging a finger across the screen instead of freezing on one frame.

8. **Cleanup and performance**:
   - Don't create new Image objects or re-run the preload loop more than once.
   - Avoid unnecessary work inside the `requestAnimationFrame` loop (don't recompute constants every frame, don't call `getContext` repeatedly).
   - Make sure the loop keeps running smoothly at 60fps range even while images are still loading (skip drawing gracefully if the target frame's image isn't ready yet).

## Configuration requirements

At the top of the JavaScript, expose clearly named, commented constants so I can customize without digging through logic:
- Total frame count
- Frame filename pattern / path
- Smoothing factor
- Any other tunable value you introduce

---

## Code quality requirements (applies to whole page)

- Plain, readable JavaScript (ES6+ is fine — `const`/`let`, arrow functions, template literals — but no TypeScript, no JSX, no modules requiring a bundler).
- Comment the non-obvious parts, especially: the cursor-to-frame-index math, the lerp/smoothing logic, and the cover-fit scaling calculation.
- CSS should reset default margins/padding and avoid unwanted scrollbars.
- No inline event handlers in HTML (`onclick="..."` etc.) — attach listeners in JavaScript.
- Keep the file structure simple: `index.html`, optionally `style.css` and `script.js` if you choose to split them out (explain your choice either way).

## Deliverables

1. Complete, ready-to-run files (`index.html` + optional `style.css`/`script.js`) that I can drop into a folder alongside a `frames/` directory and run immediately.
2. A short setup note: what to name my frame images, where to put them, and which line(s) to edit if my frame count or naming pattern is different.
3. A brief (3-5 line) explanation of how the cursor-to-frame mapping and smoothing work, so I can tune the feel myself later.
4. A one-line explanation of the layout choice for how the hero section and the character section relate to each other on the page.
5. A short note on which loading-screen visual style you chose (progress bar vs. radial ring, which ambient animation) and why.
6. If you anticipate performance issues with a large number of frames (150+), mention one practical optimization (e.g. sprite sheet, lower-res placeholders, lazy loading) — but don't implement it unless I ask; just flag it.

## What NOT to do

- Do not use any JavaScript framework, library, or build tool (no React, no Vue, no Webpack/Vite, no GSAP, no jQuery).
- Do not use scroll position or `IntersectionObserver` for the character section — that part is purely pointer/touch-position driven, not scroll driven.
- Do not hardcode assumptions that only work for exactly 100 frames — keep frame count configurable.
- Do not use `<img>` tag swapping instead of canvas for the frame sequence — canvas is required for the cover-fit cropping behavior.
- Do not leave the hero section generic or unstyled — it must look like a deliberately designed UI, not default browser styling.
- Do not use a light theme or any color palette outside the purple/dark family described above — this is a purple-branded portfolio site.
- Do not treat the loading screen as a throwaway "Loading..." text with no styling — it must match the visual quality of the rest of the site.
- Do not write generic SaaS/marketing copy ("Revolutionize your workflow," etc.) — hero copy should read like a personal portfolio introduction.
- Do not make the hero text large or centered over the character — keep it small and positioned so the character frame sequence stays clearly visible at all times.