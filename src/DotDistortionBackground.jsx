import { useEffect, useRef } from "react";

const CYAN = { r: 56, g: 189, b: 248 }; // #38bdf8
const VIOLET = { r: 168, g: 85, b: 247 }; // #a855f7

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Reusable interactive Dot Distortion Background rendered on HTML5 Canvas 2D.
 * - Uniform grid of fine cyan (#38bdf8) & soft violet (#a855f7) dots over #05070c
 * - Listens to mousemove/mouseleave on window so foreground Hero layers never block interaction
 * - Continuous requestAnimationFrame loop with elastic spring distortion, breathing wave, and glow pulses
 */
export default function DotDistortionBackground({
  className = "",
  dotGap = 20,
  baseRadius = 1.4,
  interactionRadius = 185,
  repelStrength = 26,
  baseOpacity = 0.42,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots = [];
    let rafId = null;
    let lastTime = performance.now();

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const buildGrid = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const cols = Math.ceil(width / dotGap) + 1;
      const rows = Math.ceil(height / dotGap) + 1;
      const offsetX = (width - (cols - 1) * dotGap) * 0.5;
      const offsetY = (height - (rows - 1) * dotGap) * 0.5;

      const now = performance.now();
      const nextDots = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offsetX + c * dotGap;
          const oy = offsetY + r * dotGap;

          // Smooth spatial blend between cyan (#38bdf8) and violet (#a855f7)
          const wave =
            Math.sin(c * 0.22 + r * 0.17) * 0.5 +
            Math.cos(c * 0.11 - r * 0.24) * 0.5;
          const colorMix = Math.min(1, Math.max(0, 0.5 + wave * 0.55));
          const red = Math.round(lerp(CYAN.r, VIOLET.r, colorMix));
          const green = Math.round(lerp(CYAN.g, VIOLET.g, colorMix));
          const blue = Math.round(lerp(CYAN.b, VIOLET.b, colorMix));

          // Edge vignette so the grid fades naturally into the dark background
          const nx = (ox / width) * 2 - 1;
          const ny = (oy / height) * 2 - 1;
          const distFromCenter = Math.sqrt(nx * nx + ny * ny);
          const edgeFade = Math.max(0.28, 1 - Math.pow(distFromCenter * 0.68, 2.1));

          nextDots.push({
            ox,
            oy,
            x: ox,
            y: oy,
            vx: 0,
            vy: 0,
            phase: c * 0.35 + r * 0.28 + Math.random() * 0.4,
            rgb: `${red},${green},${blue}`,
            edgeFade,
            pulseStart: -1,
            pulseDuration: 1800 + Math.random() * 1200,
            nextPulseAt: now + 600 + Math.random() * 12000,
          });
        }
      }
      dots = nextDots;
    };

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const t = now * 0.001;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const radiusSq = interactionRadius * interactionRadius;
      const springK = 95; // Elastic return stiffness
      const damping = 7.5; // Smooth elastic damping
      const dampFactor = Math.exp(-damping * dt);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        // 1. Elastic cursor repulsion based on original grid position
        let pointerProximity = 0;
        if (pointer.active) {
          const dxp = d.ox - pointer.x;
          const dyp = d.oy - pointer.y;
          const distSq = dxp * dxp + dyp * dyp;

          if (distSq < radiusSq && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / interactionRadius;
            // Smooth curve: strong ~15-26px displacement near cursor
            const strength = Math.pow(falloff, 1.35) * repelStrength;
            const nx = dxp / dist;
            const ny = dyp / dist;

            const targetX = d.ox + nx * strength;
            const targetY = d.oy + ny * strength;

            d.vx += (targetX - d.x) * springK * 1.6 * dt;
            d.vy += (targetY - d.y) * springK * 1.6 * dt;
            pointerProximity = falloff;
          } else {
            d.vx += (d.ox - d.x) * springK * dt;
            d.vy += (d.oy - d.y) * springK * dt;
          }
        } else {
          d.vx += (d.ox - d.x) * springK * dt;
          d.vy += (d.oy - d.y) * springK * dt;
        }

        d.vx *= dampFactor;
        d.vy *= dampFactor;
        d.x += d.vx * dt;
        d.y += d.vy * dt;

        // 2. Continuous gentle breathing wave across the grid
        const breath = Math.sin(t * 1.45 + d.phase);
        const breathNorm = breath * 0.5 + 0.5;

        // 3. Random glow pulses on scattered dots every few seconds
        let pulseGlow = 0;
        if (d.pulseStart < 0 && now >= d.nextPulseAt) {
          if (Math.random() < 0.16) {
            d.pulseStart = now;
          } else {
            d.nextPulseAt = now + 2000 + Math.random() * 10000;
          }
        }

        if (d.pulseStart >= 0) {
          const elapsed = now - d.pulseStart;
          if (elapsed >= d.pulseDuration) {
            d.pulseStart = -1;
            d.nextPulseAt = now + 3000 + Math.random() * 12000;
          } else {
            pulseGlow = Math.sin((elapsed / d.pulseDuration) * Math.PI);
          }
        }

        // Combine size & opacity
        const radius =
          baseRadius +
          breath * 0.26 +
          pointerProximity * 1.65 +
          pulseGlow * 1.45;

        const alpha = Math.min(
          0.95,
          (baseOpacity + breathNorm * 0.11) * d.edgeFade +
            pointerProximity * 0.55 +
            pulseGlow * 0.55
        );

        // Soft glow halo around cursor-affected dots & pulsing dots
        if (pulseGlow > 0.08 || pointerProximity > 0.18) {
          const haloAlpha = Math.min(
            0.4,
            (pulseGlow * 0.24 + pointerProximity * 0.22) * d.edgeFade
          );
          const haloRadius = radius * (2.5 + pointerProximity * 0.9 + pulseGlow * 1.3);
          ctx.fillStyle = `rgba(${d.rgb},${haloAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, haloRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Core dot
        ctx.fillStyle = `rgba(${d.rgb},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, Math.max(0.5, radius), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (
        x >= -interactionRadius &&
        x <= rect.width + interactionRadius &&
        y >= -interactionRadius &&
        y <= rect.height + interactionRadius
      ) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    buildGrid();
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
    });
    resizeObserver.observe(container);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    window.addEventListener("blur", handleMouseLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleMouseLeave);
    };
  }, [dotGap, baseRadius, interactionRadius, repelStrength, baseOpacity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden select-none bg-[#05070c] ${className}`}
      style={{ pointerEvents: "none", touchAction: "pan-y" }}
    >
      {/* Subtle deep ambient glow behind the dot grid */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_40%,rgba(56,189,248,0.09),rgba(168,85,247,0.07)_45%,transparent_75%)]" />

      <canvas
        ref={canvasRef}
        className="pointer-events-none relative z-10 block h-full w-full"
        style={{ pointerEvents: "none" }}
      />

      {/* Seamless bottom fade into the rest of the dark page (#09090b) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-b from-transparent to-[#09090b]" />
    </div>
  );
}
