"use client";
import { useRef, useEffect } from "react";

/**
 * Renders "artefakt" as a flickering ASCII-art mask.
 *
 * Approach:
 *  - Draw the word onto a hidden offscreen canvas at a large font size.
 *  - Sample the pixel brightness on a grid.
 *  - For every lit pixel, draw a random character that changes each frame.
 *  - Characters are picked from a set similar to the reference
 *    (digits, letters, symbols) and their intensity reflects the
 *    brightness of the underlying pixel so the logo stays readable.
 */
export default function ASCIICanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const CHARS = "RTF34@#%*+=:.-";
    const WORD = "artefakt";

    // Offscreen canvas for the word mask
    const off = document.createElement("canvas");
    const offCtx = off.getContext("2d");
    if (!offCtx) return;

    let width = 0;
    let height = 0;
    let fontSize = 8;    // ASCII cell size (px) — smaller = denser, matches reference
    let cols = 0;
    let rows = 0;
    let mask: Uint8ClampedArray | null = null;

    function buildMask() {
      if (!canvas || !offCtx) return;
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      // Scale fontSize based on viewport width — smaller values = denser ASCII
      fontSize = Math.max(7, Math.min(10, Math.round(width / 220)));

      cols = Math.floor(width / (fontSize * 0.6));
      rows = Math.floor(height / fontSize);

      off.width = cols;
      off.height = rows;
      offCtx.clearRect(0, 0, cols, rows);

      // Draw the word filling most of the horizontal space
      offCtx.fillStyle = "#fff";
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";

      // Find a font size that fills ~78% of the canvas width
      let px = rows;
      offCtx.font = `900 ${px}px "Archivo Black", "Arial Black", sans-serif`;
      while (offCtx.measureText(WORD).width > cols * 0.82 && px > 8) {
        px -= 1;
        offCtx.font = `900 ${px}px "Archivo Black", "Arial Black", sans-serif`;
      }
      offCtx.fillText(WORD, cols / 2, rows / 2);

      mask = offCtx.getImageData(0, 0, cols, rows).data;
    }

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      const dpr = window.devicePixelRatio || 1;
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      buildMask();
    }

    function render() {
      if (!ctx || !mask) {
        animRef.current = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px "VT323", "Space Mono", monospace`;
      ctx.fillStyle = "#fff";

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = (y * cols + x) * 4;
          const alpha = mask[idx + 3]; // alpha of white text = brightness
          if (alpha < 30) continue;

          // Random flicker — 82% chance the cell is drawn this frame
          if (Math.random() > 0.82) continue;

          const ch = CHARS[Math.floor(Math.random() * CHARS.length)];
          ctx.globalAlpha = 0.55 + Math.random() * 0.45;
          ctx.fillText(ch, x * fontSize * 0.6, y * fontSize + fontSize);
        }
      }
      ctx.globalAlpha = 1;
      animRef.current = requestAnimationFrame(render);
    }

    resizeCanvas();
    render();
    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}
