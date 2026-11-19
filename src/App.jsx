import { useEffect, useMemo, lazy, Suspense } from "react";
import { motion, MotionConfig } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Rocket, FileText, Sparkles } from "lucide-react";
import Navbar from "./Navbar";
import PropuestaValor from "./PropuestaValor";
import Ecosistema from "./Ecosistema";
import Roadmap from "./Roadmap";
import Whitepaper from "./Whitepaper";
import Footer from "./Footer";
import WebGLErrorBoundary from "./WebGLErrorBoundary";

// Modelo 3D (Three.js) cargado de forma optimizada
const HeroBackground3D = lazy(() => import("./HeroBackground3D"));

const DAPP_URL = import.meta.env.VITE_DAPP_URL || "https://app.blockmaker.xyz";
const WHITEPAPER_URL = "#whitepaper";

/* ----------------------------------- Hero ---------------------------------- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function Hero({ isMobile }) {
  const { t } = useTranslation();

  return (
    <section className="relative isolate flex min-h-svh items-center overflow-x-clip pt-16 z-10">
      {/* Escena 3D animada (poliedro / red de nodos) en el fondo del Hero.
          pointer-events: none y touch-action: pan-y garantizan cero bloqueo de scroll y toques */}
      <div
        aria-hidden="true"
        className="hero-canvas-wrapper pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
        style={{ pointerEvents: "none", touchAction: "pan-y" }}
      >
        <WebGLErrorBoundary
          fallback={
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.18),transparent_70%)]" />
          }
        >
          <Suspense fallback={null}>
            <HeroBackground3D />
          </Suspense>
        </WebGLErrorBoundary>
      </div>

      {/* Fondo: glows ambientales con radial-gradient + grilla sutil (0 costo de GPU blur y 100% inerte) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 select-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(124,58,237,0.22),transparent)]" />
        <div className="pointer-events-none absolute right-[10%] top-[55%] h-[350px] w-[350px] bg-[radial-gradient(closest-side,rgba(6,182,212,0.14),transparent)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      {/* Contenido interactivo del Hero por encima de todas las capas decorativas (z-30) */}
      <motion.div
        variants={isMobile ? undefined : container}
        initial={isMobile ? false : "hidden"}
        animate={isMobile ? undefined : "show"}
        className="relative z-30 mx-auto max-w-5xl px-6 text-center pointer-events-auto"
      >
        <motion.div
          variants={isMobile ? undefined : fadeUp}
          className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300"
        >
          <Sparkles className="pointer-events-none h-3.5 w-3.5 text-cyan-400" />
          {t("hero.badge")}
        </motion.div>

        <motion.h1
          variants={isMobile ? undefined : fadeUp}
          className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          {t("hero.titleLine1")}
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            {t("hero.titleLine2")}
          </span>
        </motion.h1>

        <motion.p
          variants={isMobile ? undefined : fadeUp}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl"
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.div
          variants={isMobile ? undefined : fadeUp}
          className="relative z-30 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row pointer-events-auto"
        >
          <a
            href={DAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="group relative z-30 inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 font-semibold text-white shadow-[0_0_40px_-8px_rgba(139,92,246,0.7)] transition-colors duration-200 pointer-events-auto touch-manipulation cursor-pointer"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 lg:group-hover:translate-x-full" />
            <Rocket className="pointer-events-none relative h-5 w-5" />
            <span className="pointer-events-none relative">{t("hero.ctaPrimary")}</span>
          </a>

          <a
            href={WHITEPAPER_URL}
            className="relative z-30 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-8 py-4 font-semibold text-slate-200 transition-colors duration-200 hover:border-white/30 hover:bg-white/10 pointer-events-auto touch-manipulation cursor-pointer"
          >
            <FileText className="pointer-events-none h-5 w-5" />
            <span className="pointer-events-none">{t("hero.ctaSecondary")}</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------ App ---------------------------------- */
export default function App() {
  const { t, i18n } = useTranslation();

  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth < 768 ||
      (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches)
    );
  }, []);

  useEffect(() => {
    document.title = t("page_title");
  }, [t, i18n.language]);

  return (
    <MotionConfig reducedMotion={isMobile ? "always" : "user"}>
      <div className="relative min-h-svh bg-[#09090b] text-slate-100 antialiased selection:bg-violet-500/40">
        <Navbar />
        <main className="relative z-20 opacity-100 visible">
          <Hero isMobile={isMobile} />

          <section id="propuesta" className="relative z-20 scroll-mt-16 opacity-100 visible overflow-x-clip">
            <PropuestaValor />
          </section>

          <Ecosistema />

          <Roadmap />

          <Whitepaper />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
