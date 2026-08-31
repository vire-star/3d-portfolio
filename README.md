# Purple-Themed Interactive Character Portfolio

A modern, high-performance personal portfolio front page built purely with **vanilla HTML5, CSS3, and JavaScript (ES6+)**. It features a dark-purple visual identity and an interactive cursor-controlled 100-frame character sequence rendered on an HTML5 `<canvas>`.

---

## 1. Quick Setup & Configuration

### File Structure
```
portfolio/
├── images/
│   ├── ezgif-frame-001.jpg
│   ├── ezgif-frame-002.jpg
│   └── ... (up to ezgif-frame-100.jpg)
├── index.html
├── style.css
├── script.js
└── README.md
```

### Running Locally
Open `index.html` directly in any modern browser, or serve it using any lightweight local static server (e.g. VS Code *Live Server*, `python -m http.server 8000`, or `npx serve .`).

### How to Customize Frame Count or Image Filenames
Open [script.js](file:///c:/Users/HP/Desktop/portfolio/script.js) and look at the `CONFIG` object at the top (lines 24–43):

```javascript
const CONFIG = {
  // 1. Change total frame count here:
  totalFrames: 100,

  // 2. Change image filename pattern or folder path here:
  getFramePath: (index) => {
    const frameNumber = String(index + 1).padStart(3, '0');
    return `images/ezgif-frame-${frameNumber}.jpg`;
  },

  // 3. Adjust cursor glide / responsiveness here (0.05 = heavy glide, 0.2 = snappy):
  smoothingFactor: 0.09,
};
```

---

## 2. Explanation of Cursor-to-Frame Mapping and Smoothing

1. **Cursor Mapping**:
   The user's horizontal mouse coordinate (`clientX`) is normalized across the viewport width (`ratio = clientX / window.innerWidth`), clamped strictly between `0.0` and `1.0`, and multiplied by `(totalFrames - 1)` to yield the target frame index.
2. **LERP Smoothing**:
   Instead of abruptly jumping to `targetFrame`, an animation loop running at 60fps via `requestAnimationFrame` continuously interpolates `currentFrame += (targetFrame - currentFrame) * smoothingFactor`. This adds natural momentum and fluid motion to the character's head turn.

---

## 3. Layout Rationale

**Layout Choice**: The interactive character canvas is positioned as a full-screen fixed backdrop layer, flanked by glassmorphic content cards on the left and right with a wide center clearance corridor. This allows the 3D character to remain the uninhibited visual hero while keeping headlines, status indicators, and call-to-action buttons legible and interactive across all screen sizes.

---

## 4. Loading Screen Design Choice

**Design Choice**: A dual-indicator system combining a glowing circular SVG radial ring (`stroke-dashoffset` interpolation) with a sleek linear progress bar and ambient pulsing purple glow orb.
**Why**: The radial ring gives an immediate focal point with real-time lerped percentage readout, while the ambient glowing background keeps the preloading moment dynamic and polished before smoothly fading into the hero page.

---

## 5. Performance Note for Large Frame Counts (150+ Frames)

If expanding to 150+ high-resolution frames in the future, the recommended optimization is **WebP/AVIF compression** alongside a **dual-resolution strategy** (preloading lightweight low-res preview frames first to make the canvas immediately interactive, then lazily swapping to high-res full frames in the background), or packing frames into a horizontal sprite sheet / video-canvas scrubbing pipeline.
