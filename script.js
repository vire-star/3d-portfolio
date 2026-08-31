/**
 * ==============================================================================
 * CURSOR-CONTROLLED CHARACTER FRAME SEQUENCE & PORTFOLIO ENGINE
 * ==============================================================================
 * Pure Vanilla JavaScript (ES6+) with zero external dependencies.
 * 
 * Features:
 * - Real-time preloader with smoothly lerped SVG radial ring and progress bar
 * - Mouse cursor and touch/swipe tracking mapped to frame indices
 * - Smooth frame interpolation (LERP) driven by requestAnimationFrame
 * - Cover-fit canvas rendering with Retina/High-DPI support
 * - Window resize management and cleanup
 */

'use strict';

/* ==============================================================================
   1. CONFIGURATION & TUNABLE PARAMETERS
   ============================================================================== */
const CONFIG = {
  // Total number of frame images in the sequence
  totalFrames: 100,

  // Function generating image path for given 0-based frame index
  // Image files are named ezgif-frame-001.jpg through ezgif-frame-100.jpg
  getFramePath: (index) => {
    const frameNumber = String(index + 1).padStart(3, '0');
    return `images/ezgif-frame-${frameNumber}.jpg`;
  },

  // Smoothing factor for linear interpolation (LERP).
  // 0.05 = heavy glide/momentum, 0.10 = balanced responsive glide, 0.25 = snappy
  smoothingFactor: 0.09,

  // Display counter lerp speed (how quickly the percentage number counts up)
  counterLerpFactor: 0.12,

  // Circumference of the SVG loading circle (2 * PI * r = 2 * Math.PI * 52 ≈ 326.72)
  ringCircumference: 326.72,
};

/* ==============================================================================
   2. DOM ELEMENT REFERENCES & APPLICATION STATE
   ============================================================================== */
const DOM = {
  canvas: document.getElementById('hero-canvas'),
  heroContainer: document.getElementById('hero-container'),
  loaderOverlay: document.getElementById('loader-overlay'),
  loaderPercent: document.getElementById('loader-percent'),
  loaderCircleProgress: document.getElementById('loader-circle-progress'),
  loaderBarFill: document.getElementById('loader-bar-fill'),
  loaderStatus: document.getElementById('loader-status'),
};

const state = {
  images: [],               // Array holding HTMLImageElement instances
  loadedCount: 0,           // Number of images successfully loaded
  targetPercent: 0,         // Target percentage based on actual loaded count (0 - 100)
  displayPercent: 0,        // Interpolated percentage shown in UI
  targetFrame: 0,           // Target frame index computed from cursor position (0 to totalFrames - 1)
  currentFrame: 0,          // Current smoothly lerped frame index
  isFullyLoaded: false,     // Flag when all assets are loaded and entrance has started
  isPointerActive: false,   // True after initial user pointer movement
  canvasWidth: 0,           // Cached canvas CSS width
  canvasHeight: 0,          // Cached canvas CSS height
  dpr: 1,                   // Device pixel ratio for sharp rendering
};

// 2D Canvas Rendering Context
const ctx = DOM.canvas.getContext('2d', { alpha: false });

/* ==============================================================================
   3. PRELOADING ENGINE & PROGRESS TRACKING
   ============================================================================== */

/**
 * Preloads all sequence images in parallel.
 * Updates the actual loaded count and drives the animated loading screen.
 */
function preloadFrameSequence() {
  const { totalFrames, getFramePath } = CONFIG;

  for (let i = 0; i < totalFrames; i++) {
    const img = new Image();
    img.src = getFramePath(i);

    // Success handler
    img.onload = () => {
      state.loadedCount++;
      state.targetPercent = (state.loadedCount / totalFrames) * 100;
      checkPreloadCompletion();
    };

    // Error handler: gracefully advance count so app doesn't stall if a frame is missing
    img.onerror = () => {
      console.warn(`[FrameSequence] Failed to load frame index ${i}: ${img.src}`);
      state.loadedCount++;
      state.targetPercent = (state.loadedCount / totalFrames) * 100;
      checkPreloadCompletion();
    };

    state.images.push(img);
  }
}

/**
 * Checks if all frames have loaded and initiates the smooth entrance transition.
 */
function checkPreloadCompletion() {
  if (state.loadedCount >= CONFIG.totalFrames && !state.isFullyLoaded) {
    state.isFullyLoaded = true;
    state.targetPercent = 100;

    if (DOM.loaderStatus) {
      DOM.loaderStatus.textContent = 'Ready!';
    }

    // Allow the percentage animation to catch up to 100 before fading out
    setTimeout(transitionIntoHero, 450);
  }
}

/**
 * Fades out loading overlay and reveals the hero UI.
 */
function transitionIntoHero() {
  if (DOM.loaderOverlay) {
    DOM.loaderOverlay.classList.add('is-hidden');
  }
  if (DOM.heroContainer) {
    DOM.heroContainer.classList.add('loaded');
  }

  // Draw initial frame
  drawCurrentFrame();
}

/**
 * Updates the visual loading UI (circular SVG ring, linear progress bar, and counter).
 * Called inside the main requestAnimationFrame loop for fluid 60fps interpolation.
 */
function updateLoadingVisuals() {
  if (state.displayPercent < state.targetPercent) {
    // Lerp the displayed percentage towards the real target percentage
    state.displayPercent += (state.targetPercent - state.displayPercent) * CONFIG.counterLerpFactor;
    
    // Snap when close
    if (Math.abs(state.targetPercent - state.displayPercent) < 0.2) {
      state.displayPercent = state.targetPercent;
    }

    const roundedPercent = Math.min(100, Math.floor(state.displayPercent));

    // 1. Update text counter
    if (DOM.loaderPercent) {
      DOM.loaderPercent.innerHTML = `${roundedPercent}<span>%</span>`;
    }

    // 2. Update circular SVG progress ring (via strokeDashoffset)
    if (DOM.loaderCircleProgress) {
      const offset = CONFIG.ringCircumference - (state.displayPercent / 100) * CONFIG.ringCircumference;
      DOM.loaderCircleProgress.style.strokeDashoffset = offset.toFixed(2);
    }

    // 3. Update linear progress bar fill width
    if (DOM.loaderBarFill) {
      DOM.loaderBarFill.style.width = `${state.displayPercent.toFixed(1)}%`;
    }
  }
}

/* ==============================================================================
   4. CANVAS RENDERING & COVER-FIT MATH
   ============================================================================== */

/**
 * Resizes canvas dimensions to match viewport size, taking into account
 * window.devicePixelRatio for sharp, crisp rendering on Retina displays.
 */
function handleResize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap at 2x for performance

  state.canvasWidth = width;
  state.canvasHeight = height;
  state.dpr = dpr;

  // Set buffer resolution
  DOM.canvas.width = Math.round(width * dpr);
  DOM.canvas.height = Math.round(height * dpr);

  // Set CSS display dimensions
  DOM.canvas.style.width = `${width}px`;
  DOM.canvas.style.height = `${height}px`;

  // Scale context coordinate system to match CSS pixels
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Re-render current frame immediately on resize
  drawCurrentFrame();
}

/**
 * Draws the active frame on the canvas using cover-fit scaling algorithm.
 * 
 * --- Cover-Fit Math Explanation ---
 * Given canvas dimensions (C_w, C_h) and image dimensions (I_w, I_h):
 * 1. Compute scale ratio: Math.max(C_w / I_w, C_h / I_h)
 *    Using max() ensures the image fully covers both width and height without gaps.
 * 2. Calculate scaled dimensions: drawWidth = I_w * scale, drawHeight = I_h * scale
 * 3. Calculate centered offsets: dx = (C_w - drawWidth) / 2, dy = (C_h - drawHeight) / 2
 *    This clips excess edges equally from top/bottom or left/right.
 */
function drawCurrentFrame() {
  const frameIndex = Math.min(
    CONFIG.totalFrames - 1,
    Math.max(0, Math.round(state.currentFrame))
  );

  const img = state.images[frameIndex];

  // Only draw if image is valid and fully loaded
  if (!img || !img.complete || img.naturalWidth === 0) {
    return;
  }

  const canvasWidth = state.canvasWidth;
  const canvasHeight = state.canvasHeight;
  const imgWidth = img.naturalWidth;
  const imgHeight = img.naturalHeight;

  // Calculate cover-fit scale
  const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
  const drawWidth = imgWidth * scale;
  const drawHeight = imgHeight * scale;

  // Center the image within canvas
  const drawX = (canvasWidth - drawWidth) * 0.5;
  const drawY = (canvasHeight - drawHeight) * 0.5;

  // Clear previous frame and draw newly fitted image
  ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
}

/* ==============================================================================
   5. POINTER & CURSOR TRACKING LOGIC
   ============================================================================== */

/**
 * Computes target frame from horizontal cursor or touch coordinate.
 * 
 * --- Cursor-to-Frame Math Explanation ---
 * 1. Normalize horizontal position into a 0.0 to 1.0 ratio:
 *    ratio = clientX / window.innerWidth
 * 2. Clamp ratio strictly between 0 and 1:
 *    clampedRatio = Math.max(0, Math.min(1, ratio))
 * 3. Map clamped ratio to frame index range [0, totalFrames - 1]:
 *    targetFrame = clampedRatio * (totalFrames - 1)
 * 
 * Result:
 * - Far left (clientX = 0) -> targetFrame = 0 (looking left)
 * - Center (clientX = innerWidth / 2) -> targetFrame = 49.5 (looking forward)
 * - Far right (clientX = innerWidth) -> targetFrame = 99 (looking right)
 */
function updatePointerPosition(clientX) {
  const width = window.innerWidth || 1;
  const ratio = Math.max(0, Math.min(1, clientX / width));
  state.targetFrame = ratio * (CONFIG.totalFrames - 1);
  state.isPointerActive = true;
}

/**
 * Handles mouse movement across the window.
 */
function onMouseMove(event) {
  updatePointerPosition(event.clientX);
}

/**
 * Handles touch movement for mobile / touchscreen devices.
 */
function onTouchMove(event) {
  if (event.touches && event.touches.length > 0) {
    updatePointerPosition(event.touches[0].clientX);
  }
}

/* ==============================================================================
   6. MAIN ANIMATION LOOP (requestAnimationFrame)
   ============================================================================== */

/**
 * Continuous animation loop running at display refresh rate (60fps+).
 * Handles:
 * 1. Loading screen visual interpolation
 * 2. Character head turning LERP interpolation
 * 
 * --- LERP (Linear Interpolation) Math Explanation ---
 * currentFrame += (targetFrame - currentFrame) * smoothingFactor
 * Every frame, currentFrame moves a fraction (smoothingFactor, e.g. 9%) of the
 * remaining distance toward targetFrame. This produces a smooth, natural ease-out
 * momentum rather than abrupt, jagged frame jumps on rapid cursor movement.
 */
function animationLoop() {
  // 1. Update loading screen progress visuals while loading
  if (!state.isFullyLoaded || state.displayPercent < 100) {
    updateLoadingVisuals();
  }

  // 2. Perform frame smoothing once loaded
  if (state.isFullyLoaded) {
    const diff = state.targetFrame - state.currentFrame;

    // Only redraw if there is meaningful difference between frames
    if (Math.abs(diff) > 0.001) {
      state.currentFrame += diff * CONFIG.smoothingFactor;
      drawCurrentFrame();
    }
  }

  // Request next animation frame
  requestAnimationFrame(animationLoop);
}

/* ==============================================================================
   7. INITIALIZATION & EVENT BINDINGS
   ============================================================================== */

function init() {
  // Set initial frame centered
  state.targetFrame = (CONFIG.totalFrames - 1) * 0.5;
  state.currentFrame = state.targetFrame;

  // Initialize canvas sizing
  handleResize();

  // Bind event listeners
  window.addEventListener('resize', handleResize, { passive: true });
  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: true });
  window.addEventListener('touchstart', onTouchMove, { passive: true });

  // Start preloading images
  preloadFrameSequence();

  // Kick off animation loop
  requestAnimationFrame(animationLoop);
}

// Boot application when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
