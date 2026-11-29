import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Box,
  Database,
  ShieldCheck,
  Printer,
  Rocket,
  FileText,
  ArrowUpRight,
  ChevronDown,
  Lock,
  Fingerprint,
  Sparkles,
  BadgeCheck,
} from "lucide-react";
import Navbar from "./Navbar";
import IpInfrastructure from "./IpInfrastructure";
import SoneiumAlignment from "./SoneiumAlignment";
import PropuestaValor from "./PropuestaValor";
import Ecosistema from "./Ecosistema";
import Roadmap from "./Roadmap";
import Whitepaper from "./Whitepaper";
import ClosingCta from "./ClosingCta";
import Footer from "./Footer";
import WebGLErrorBoundary from "./WebGLErrorBoundary";

const PreviewScrollScene3D = lazy(() => import("./PreviewScrollScene3D"));

const DAPP_URL = import.meta.env.VITE_DAPP_URL || "https://app.blockmaker.xyz";

const COPY = {
  en: {
    scrollHint: "Scroll to explore",
    seals: {
      ipfs: "ipfs://QmBlockMaker…7x9E · SHA-256",
      chain: "ERC-1155 · ERC-2981 · Soneium",
      verified: "Verified · BlockMaker × Soneium",
    },
    beats: [
      {
        step: "01",
        eyebrow: "RAW CAD GEOMETRY",
        title: "Raw 3D Geometry.",
        description: "Upload STL & 3MF files straight from your CAD workflow.",
        detail:
          "Your high-precision source meshes stay protected behind an interactive, obfuscated WebGL preview—never exposed on public URLs.",
        pills: [
          { label: "STL / 3MF Native", icon: "box" },
          { label: "Mesh Obfuscation", icon: "sparkles" },
          { label: "Zero Public Links", icon: "lock" },
        ],
      },
      {
        step: "02",
        eyebrow: "ANCHORED ON IPFS",
        title: "Anchored on IPFS.",
        description: "Immutable decentralized storage with cryptographic hashing.",
        detail:
          "Master manufacturing files are encrypted and pinned via Pinata IPFS, unlocked strictly through cryptographic signature by verified license holders.",
        pills: [
          { label: "Pinata IPFS Vault", icon: "database" },
          { label: "Cryptographic Gate", icon: "lock" },
        ],
      },
      {
        step: "03",
        eyebrow: "ON-CHAIN IP",
        title: "On-Chain IP on Soneium.",
        description: "ERC-1155 ownership & automated ERC-2981 royalties built in.",
        detail:
          "Distinguish personal print passes from verifiable Commercial License Tokens while embedding sub-tolerance geometric watermarks for provenance auditing.",
        pills: [
          { label: "ERC-1155 Licenses", icon: "shield" },
          { label: "ERC-2981 · 97.5% / 2.5%", icon: "sparkles" },
          { label: "Mesh Watermarking", icon: "fingerprint" },
        ],
      },
      {
        step: "04",
        eyebrow: "GLOBAL PRODUCTION",
        title: "Verified Global Printing.",
        description: "Monetize your craft without ever leaking raw source files.",
        detail:
          "Bridge digital IP ownership with on-demand physical merchandise, print farms, and fan co-creation—settled instantly on Soneium L2.",
        pills: [
          { label: "B2B & Maker Ready", icon: "printer" },
          { label: "Instant L2 Settlement", icon: "shield" },
        ],
        ctas: { primary: "Launch dApp", secondary: "Read Whitepaper", addendum: "IP Addendum (Sec. 08)" },
      },
    ],
  },
  es: {
    scrollHint: "Scrolleá para explorar",
    seals: {
      ipfs: "ipfs://QmBlockMaker…7x9E · SHA-256",
      chain: "ERC-1155 · ERC-2981 · Soneium",
      verified: "Verificado · BlockMaker × Soneium",
    },
    beats: [
      {
        step: "01",
        eyebrow: "GEOMETRÍA CAD PURA",
        title: "Geometría 3D Pura.",
        description: "Subí archivos STL y 3MF directo desde tu flujo de trabajo CAD.",
        detail:
          "Tus mallas originales de alta precisión quedan resguardadas tras una vista previa WebGL interactiva y ofuscada, nunca expuestas en URLs públicas.",
        pills: [
          { label: "STL / 3MF Nativo", icon: "box" },
          { label: "Ofuscación de Malla", icon: "sparkles" },
          { label: "Cero URLs Públicas", icon: "lock" },
        ],
      },
      {
        step: "02",
        eyebrow: "ANCLADO EN IPFS",
        title: "Anclado en IPFS.",
        description: "Almacenamiento descentralizado inmutable con hashing criptográfico.",
        detail:
          "Los archivos maestros de fabricación se encriptan y fijan en Pinata IPFS, desbloqueándose solo mediante firma criptográfica del titular de la licencia.",
        pills: [
          { label: "Bóveda Pinata IPFS", icon: "database" },
          { label: "Acceso Token-Gated", icon: "lock" },
        ],
      },
      {
        step: "03",
        eyebrow: "IP ON-CHAIN",
        title: "IP On-Chain en Soneium.",
        description: "Propiedad ERC-1155 y regalías automáticas ERC-2981 integradas.",
        detail:
          "Distinguí pases de impresión personal de Tokens de Licencia Comercial verificables e incorporá marcas de agua geométricas auditables.",
        pills: [
          { label: "Licencias ERC-1155", icon: "shield" },
          { label: "ERC-2981 · 97.5% / 2.5%", icon: "sparkles" },
          { label: "Marca Geométrica", icon: "fingerprint" },
        ],
      },
      {
        step: "04",
        eyebrow: "PRODUCCIÓN GLOBAL",
        title: "Impresión Global Verificada.",
        description: "Monetizá tu arte sin filtrar nunca los archivos fuente editables.",
        detail:
          "Conectá la propiedad intelectual digital con mercancía física bajo demanda, talleres y co-creación de fans con liquidación instantánea en Soneium L2.",
        pills: [
          { label: "Listo para B2B y Makers", icon: "printer" },
          { label: "Liquidación Instantánea L2", icon: "shield" },
        ],
        ctas: { primary: "Lanzar dApp", secondary: "Leer Whitepaper", addendum: "Anexo IP (Sec. 08)" },
      },
    ],
  },
};

function PillIcon({ name }) {
  const cyan = "h-3.5 w-3.5 text-cyan-400 shrink-0";
  switch (name) {
    case "box":
      return <Box className={cyan} />;
    case "database":
      return <Database className={cyan} />;
    case "printer":
      return <Printer className={cyan} />;
    case "shield":
      return <ShieldCheck className="h-3.5 w-3.5 text-violet-400 shrink-0" />;
    case "lock":
      return <Lock className="h-3.5 w-3.5 text-fuchsia-400 shrink-0" />;
    case "fingerprint":
      return <Fingerprint className="h-3.5 w-3.5 text-fuchsia-400 shrink-0" />;
    default:
      return <Sparkles className="h-3.5 w-3.5 text-violet-400 shrink-0" />;
  }
}

// Rangos [entra, pico-inicio, pico-fin, sale] con transición rápida para nitidez total en todo el tramo
const BEAT_RANGES = [
  { input: [0.0, 0.01, 0.21, 0.245], opacity: [1, 1, 1, 0], y: [0, 0, 0, -18], blur: [0, 0, 0, 6] },
  { input: [0.25, 0.275, 0.465, 0.495], opacity: [0, 1, 1, 0], y: [20, 0, 0, -18], blur: [6, 0, 0, 6] },
  { input: [0.5, 0.525, 0.715, 0.745], opacity: [0, 1, 1, 0], y: [20, 0, 0, -18], blur: [6, 0, 0, 6] },
  { input: [0.75, 0.775, 0.98, 1.0], opacity: [0, 1, 1, 1], y: [20, 0, 0, 0], blur: [6, 0, 0, 0] },
];

/**
 * Bloque tipográfico. Todos los beats comparten la misma celda de un grid (nunca se
 * desplazan entre sí) y los inactivos quedan con opacity 0 + visibility hidden +
 * pointer-events none, por lo que jamás pueden pisarse.
 */
function ScrollBeat({ beat, index, smoothProgress, isEn }) {
  const r = BEAT_RANGES[index];
  const opacity = useTransform(smoothProgress, r.input, r.opacity);
  const y = useTransform(smoothProgress, r.input, r.y);
  const blur = useTransform(smoothProgress, r.input, r.blur);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  const visibility = useTransform(opacity, (o) => (o > 0.02 ? "visible" : "hidden"));
  const pointerEvents = useTransform(opacity, (o) => (o > 0.6 ? "auto" : "none"));

  const whitepaperHref = isEn ? "/whitepaper_en.pdf" : "/whitepaper_es.pdf";
  const addendumHref = isEn ? "/whitepaper_addendum_ip_en.pdf" : "/whitepaper_addendum_ip_es.pdf";

  return (
    <motion.div style={{ opacity, y, filter, visibility, pointerEvents, gridArea: "1 / 1" }} className="w-full">
      <div className="inline-flex items-center gap-2.5 rounded-full border border-violet-500/30 bg-violet-950/40 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-violet-300">
        <span className="font-mono text-cyan-300">{beat.step} / 04</span>
        <span className="h-3 w-px bg-white/20" aria-hidden="true" />
        <span>{beat.eyebrow}</span>
      </div>

      <h2 className="mt-4 sm:mt-5 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.06]">
        {beat.title}
      </h2>

      <p className="mt-3 sm:mt-4 text-base sm:text-lg lg:text-xl font-medium text-slate-200 leading-snug">{beat.description}</p>

      <p className="mt-3 hidden sm:block text-sm lg:text-base text-slate-400 leading-relaxed max-w-md">{beat.detail}</p>

      <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2">
        {beat.pills.map((pill) => (
          <span
            key={pill.label}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/80 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium text-slate-300"
          >
            <PillIcon name={pill.icon} />
            <span>{pill.label}</span>
          </span>
        ))}
      </div>

      {beat.ctas && (
        <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <a
            href={DAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-5 sm:px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-8px_rgba(139,92,246,0.7)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <Rocket className="h-4 w-4" />
            <span>{beat.ctas.primary}</span>
            <ArrowUpRight className="h-4 w-4 opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={whitepaperHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 sm:px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10 cursor-pointer"
          >
            <FileText className="h-4 w-4 text-cyan-400" />
            <span>{beat.ctas.secondary}</span>
          </a>
          <a
            href={addendumHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-3 text-xs font-semibold text-violet-200 transition-colors hover:bg-violet-500/20 cursor-pointer"
          >
            <span>{beat.ctas.addendum}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </motion.div>
  );
}

/** Sellos discretos (DOM nítido) al pie del panel visual derecho. */
function SealLayer({ smoothProgress, seals }) {
  const ipfsO = useTransform(smoothProgress, [0.28, 0.34, 0.43, 0.49], [0, 1, 1, 0]);
  const chainO = useTransform(smoothProgress, [0.53, 0.59, 0.68, 0.74], [0, 1, 1, 0]);
  const verifiedO = useTransform(smoothProgress, [0.78, 0.84, 1, 1], [0, 1, 1, 1]);
  const toVisibility = (o) => (o > 0.02 ? "visible" : "hidden");
  const ipfsV = useTransform(ipfsO, toVisibility);
  const chainV = useTransform(chainO, toVisibility);
  const verifiedV = useTransform(verifiedO, toVisibility);

  const base =
    "pointer-events-none inline-flex items-center gap-2 rounded-full border bg-slate-950/80 px-3.5 py-2 text-[11px] sm:text-xs backdrop-blur-md";

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-6 sm:bottom-10 z-10 grid place-items-center px-4">
      <motion.div style={{ opacity: ipfsO, visibility: ipfsV, gridArea: "1 / 1" }} className={`${base} border-cyan-500/30 font-mono text-cyan-300`}>
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        {seals.ipfs}
      </motion.div>

      <motion.div style={{ opacity: chainO, visibility: chainV, gridArea: "1 / 1" }} className={`${base} border-violet-500/30 text-violet-200`}>
        <img src="/one-line-white.svg" alt="Soneium" className="h-3 w-auto opacity-90" />
        <span className="h-3 w-px bg-white/20" aria-hidden="true" />
        <span className="font-mono">{seals.chain.replace(" · Soneium", "")}</span>
      </motion.div>

      <motion.div style={{ opacity: verifiedO, visibility: verifiedV, gridArea: "1 / 1" }} className={`${base} border-emerald-400/30 text-slate-100`}>
        <img src="/logo.png" alt="BlockMaker" className="h-5 w-5 object-contain" />
        <span className="text-slate-500">×</span>
        <img src="/one-line-white.svg" alt="Soneium" className="h-3 w-auto opacity-90" />
        <span className="h-3 w-px bg-white/20" aria-hidden="true" />
        <BadgeCheck className="h-4 w-4 text-emerald-400" />
        <span className="font-semibold">{seals.verified}</span>
      </motion.div>
    </div>
  );
}

export default function PreviewScrollPage() {
  const { i18n } = useTranslation();
  const trackRef = useRef(null);
  const flowRef = useRef(null);
  const progressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const currentLang = (i18n.resolvedLanguage || i18n.language || "en").toLowerCase();
  const isEn = currentLang.startsWith("en");
  const copy = useMemo(() => (isEn ? COPY.en : COPY.es), [isEn]);

  useEffect(() => {
    document.title = "BlockMaker | 3D IP Scrollytelling Preview";
  }, []);

  // Progreso global de lectura en toda la página (0% arriba -> 100% footer)
  const { scrollYProgress: pageScrollProgress } = useScroll();
  const pageScaleX = useSpring(pageScrollProgress, { stiffness: 220, damping: 32, restDelta: 0.0005 });

  // Progreso interno del escenario 3D (450vh)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.0005 });

  // Transición fluida de salida al abandonar el Hero 3D hacia las secciones inferiores
  const { scrollYProgress: exitScrollProgress } = useScroll({ target: trackRef, offset: ["end end", "end start"] });
  const heroExitOpacity = useTransform(exitScrollProgress, [0, 0.55], [1, 0]);
  const heroExitScale = useTransform(exitScrollProgress, [0, 0.6], [1, 0.95]);
  const bottomVeilOpacity = useTransform(exitScrollProgress, [0, 0.45], [0, 1]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    progressRef.current = latest;
    const next = latest < 0.25 ? 0 : latest < 0.5 ? 1 : latest < 0.75 ? 2 : 3;
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  // Scroll Reveal continuo estilo Apple (IntersectionObserver amount ~ 0.2, stagger 80ms) para las secciones inferiores
  useEffect(() => {
    const root = flowRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    const sections = Array.from(root.querySelectorAll("section"));
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) return;

    const prepared = [];
    sections.forEach((sec) => {
      const headers = sec.querySelectorAll("h2, h2 + p, span.rounded-full, div.rounded-full");
      headers.forEach((el) => {
        if (el.closest("article")) return;
        el.classList.add("apple-reveal-item");
        el.style.transitionDelay = "0ms";
        prepared.push(el);
      });

      const cards = sec.querySelectorAll("article, .grid > div");
      cards.forEach((card, idx) => {
        card.classList.add("apple-reveal-card");
        card.style.transitionDelay = `${Math.min(idx, 6) * 80}ms`;
        prepared.push(card);
      });
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    prepared.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      prepared.forEach((el) => {
        el.classList.remove("apple-reveal-item", "apple-reveal-card", "is-revealed");
        el.style.transitionDelay = "";
      });
    };
  }, []);

  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.06], [1, 0]);
  const railScaleY = useTransform(smoothProgress, [0, 1], [0.04, 1]);

  const jumpToPhase = (idx) => {
    if (!trackRef.current) return;
    const top = window.scrollY + trackRef.current.getBoundingClientRect().top;
    const scrollable = trackRef.current.offsetHeight - window.innerHeight;
    const targets = [0.02, 0.37, 0.62, 0.95];
    window.scrollTo({ top: top + scrollable * targets[idx], behavior: "smooth" });
  };

  return (
    <div className="relative min-h-svh bg-[#09090b] text-slate-100 antialiased selection:bg-violet-500/40">
      {/* Estilos scoped exclusivamente a /preview-scroll para Apple Scroll Reveal y hover sutil */}
      <style>{`
        .preview-apple-flow .apple-reveal-item,
        .preview-apple-flow .apple-reveal-card {
          opacity: 0;
          transform: translateY(24px);
          transition:
            opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1),
            transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.3s ease,
            box-shadow 0.3s ease;
          will-change: opacity, transform;
        }
        .preview-apple-flow .apple-reveal-item.is-revealed,
        .preview-apple-flow .apple-reveal-card.is-revealed {
          opacity: 1;
          transform: translateY(0);
        }
        @media (hover: hover) {
          .preview-apple-flow article:hover {
            transform: translateY(-4px) !important;
            border-color: rgba(0, 240, 255, 0.32) !important;
            box-shadow: 0 20px 45px -16px rgba(139, 92, 246, 0.28) !important;
          }
        }
      `}</style>

      <Navbar />

      {/* Línea global de progreso de lectura (2px) en el borde inferior del Navbar fijo */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-16 z-[60] h-[2px] bg-white/5"
      >
        <motion.div
          style={{ scaleX: pageScaleX, transformOrigin: "left" }}
          className="h-full w-full bg-gradient-to-r from-[#00F0FF] via-[#2563EB] to-[#8B5CF6] shadow-[0_0_10px_rgba(0,240,255,0.65)]"
        />
      </div>

      <main className="relative z-10 overflow-x-clip">
        <div ref={trackRef} className="relative h-[450vh] w-full">
          <motion.div
            style={{ opacity: heroExitOpacity, scale: heroExitScale }}
            className="sticky top-0 h-svh w-full overflow-hidden bg-[#09090b] origin-center"
          >
            {/* ---------- Mitad derecha (55%): escenario visual 3D confinado ---------- */}
            <div className="absolute inset-x-0 top-16 h-[42%] overflow-hidden md:inset-x-auto md:right-0 md:top-0 md:h-full md:w-[55%]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side_at_50%_50%,rgba(0,240,255,0.12),rgba(37,99,235,0.08)_45%,rgba(139,92,246,0.12)_70%,transparent)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
              />
              <WebGLErrorBoundary fallback={<div className="pointer-events-none absolute inset-0" />}>
                <Suspense fallback={null}>
                  <PreviewScrollScene3D progressRef={progressRef} />
                </Suspense>
              </WebGLErrorBoundary>
              <SealLayer smoothProgress={smoothProgress} seals={copy.seals} />
            </div>

            {/* ---------- Mitad izquierda (45%): solo tipografía, fondo limpio ---------- */}
            <div className="absolute inset-x-0 bottom-0 top-[calc(4rem+42%)] z-20 flex items-start bg-[#09090b] px-6 pb-16 pt-3 md:inset-x-auto md:left-0 md:top-0 md:h-full md:w-[45%] md:items-center md:border-r md:border-white/5 md:pb-0 md:pl-10 md:pr-8 md:pt-16 lg:pl-16">
              <div className="grid w-full max-w-xl">
                {copy.beats.map((beat, idx) => (
                  <ScrollBeat key={beat.step} beat={beat} index={idx} smoothProgress={smoothProgress} isEn={isEn} />
                ))}
              </div>

              <motion.div
                style={{ opacity: scrollHintOpacity }}
                className="pointer-events-none absolute bottom-8 left-0 hidden w-full items-center gap-2 pl-10 text-[11px] font-medium uppercase tracking-wider text-slate-500 md:flex lg:pl-16"
              >
                <ChevronDown className="h-4 w-4 animate-bounce text-cyan-400" />
                <span>{copy.scrollHint}</span>
              </motion.div>
            </div>

            {/* ---------- Indicador lateral de progreso (desktop, confinado al sticky stage) ---------- */}
            <aside aria-label="Scroll progress" className="absolute right-4 top-1/2 z-30 hidden -translate-y-1/2 md:flex lg:right-8">
              <div className="relative flex flex-col items-center gap-5 py-2">
                <div className="absolute bottom-2 top-2 w-[2px] rounded-full bg-white/10" />
                <motion.div
                  style={{ scaleY: railScaleY, transformOrigin: "top" }}
                  className="absolute bottom-2 top-2 w-[2px] rounded-full bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500"
                />
                {copy.beats.map((beat, idx) => {
                  const active = activeIndex === idx;
                  return (
                    <button
                      key={beat.step}
                      type="button"
                      onClick={() => jumpToPhase(idx)}
                      title={`${beat.step} — ${beat.title}`}
                      className="group relative z-10 flex cursor-pointer items-center justify-center p-1"
                    >
                      <span
                        className={`block rounded-full transition-all duration-300 ${
                          active
                            ? "h-3.5 w-3.5 bg-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.9)] ring-4 ring-cyan-400/20"
                            : "h-2 w-2 bg-slate-600 group-hover:bg-slate-300"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* ---------- Indicador compacto (mobile, confinado al sticky stage) ---------- */}
            <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex justify-center md:hidden">
              <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/90 px-3.5 py-1.5 shadow-xl backdrop-blur-md">
                {copy.beats.map((beat, idx) => (
                  <button
                    key={beat.step}
                    type="button"
                    onClick={() => jumpToPhase(idx)}
                    aria-label={beat.title}
                    className={`h-2 rounded-full transition-all duration-300 ${activeIndex === idx ? "w-6 bg-cyan-400" : "w-2 bg-slate-600"}`}
                  />
                ))}
              </div>
            </div>
            {/* Velo degradado inferior que suaviza la salida del Hero 3D hacia la siguiente sección */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: bottomVeilOpacity }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-40 bg-gradient-to-b from-transparent via-[#09090b]/85 to-[#09090b]"
            />
          </motion.div>
        </div>

        {/* Secciones reales de la landing dentro de /preview-scroll con Scroll Reveal estilo Apple */}
        <div ref={flowRef} className="preview-apple-flow relative z-20 bg-[#09090b]">
          <IpInfrastructure />

          <SoneiumAlignment />

          <section id="propuesta" className="relative z-20 scroll-mt-28 opacity-100 visible overflow-x-clip">
            <PropuestaValor />
          </section>

          <Ecosistema />

          <Roadmap />

          <Whitepaper />

          <ClosingCta />
        </div>
      </main>

      <Footer />
    </div>
  );
}
