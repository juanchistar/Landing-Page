import { useEffect, useMemo } from "react";
import { motion, MotionConfig } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Rocket, FileText, ExternalLink } from "lucide-react";
import Navbar from "./Navbar";
import DotDistortionBackground from "./DotDistortionBackground";
import IpInfrastructure from "./IpInfrastructure";
import SoneiumAlignment from "./SoneiumAlignment";
import PropuestaValor from "./PropuestaValor";
import Ecosistema from "./Ecosistema";
import Roadmap from "./Roadmap";
import Whitepaper from "./Whitepaper";
import PayMakerSection from "./PayMakerSection";
import AniMakerSection from "./AniMakerSection";
import ClosingCta from "./ClosingCta";
import Footer from "./Footer";
import { CONTRACT_ADDRESS, EXPLORER_URL } from "./TestnetContractCard";

const DAPP_URL = import.meta.env.VITE_DAPP_URL || "https://app.blockmaker.xyz";
const WHITEPAPER_URL = "#whitepaper";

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
    <section className="relative isolate flex min-h-svh items-center justify-center overflow-x-clip pt-16 z-10 bg-[#05070c]">
      {/* Fondo interactivo Dot Distortion Shader (Canvas 2D) */}
      <DotDistortionBackground />

      {/* Marcador sutil de vista previa */}
      <div className="pointer-events-none fixed bottom-4 right-4 z-50 rounded-full border border-cyan-400/30 bg-[#05070c]/80 px-3 py-1 text-[11px] font-mono text-cyan-300 backdrop-blur-md shadow-lg">
        PREVIEW · /preview-dot-shader
      </div>

      {/* Contenido interactivo del Hero por encima de la capa de fondo (z-30) */}
      <motion.div
        variants={isMobile ? undefined : container}
        initial={isMobile ? false : "hidden"}
        animate={isMobile ? undefined : "show"}
        className="relative z-30 mx-auto max-w-5xl px-6 text-center pointer-events-auto py-12"
      >
        {/* Degradado radial sutil detrás del bloque central de texto para legibilidad y contraste */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(5,7,12,0.82)_0%,rgba(5,7,12,0.45)_62%,transparent_100%)] select-none"
        />

        {/* Pill interactivo de Testnet Soneium Minato con enlace al explorador de bloques */}
        <motion.div variants={isMobile ? undefined : fadeUp}>
          <a
            href={EXPLORER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-950/40 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-violet-900/40 hover:text-white pointer-events-auto touch-manipulation shadow-lg shadow-violet-950/40"
            title={t("testnet.notice")}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span className="text-violet-300 font-semibold">{t("testnet.pillPrefix")}</span>
            <span className="text-slate-500">•</span>
            <span className="font-mono text-cyan-300">{`${CONTRACT_ADDRESS.slice(0, 6)}...${CONTRACT_ADDRESS.slice(-4)}`}</span>
            <ExternalLink className="h-3 w-3 text-slate-400 group-hover:text-cyan-300 transition-colors" />
          </a>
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
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl font-normal"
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

export default function PreviewDotShaderPage() {
  const { t, i18n } = useTranslation();

  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth < 768 ||
      (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches)
    );
  }, []);

  useEffect(() => {
    document.title = `${t("page_title")} — Dot Distortion Preview`;
  }, [t, i18n.language]);

  return (
    <MotionConfig reducedMotion={isMobile ? "always" : "user"}>
      <div className="relative min-h-svh bg-[#09090b] text-slate-100 antialiased selection:bg-violet-500/40">
        <Navbar />
        <main className="relative z-20 opacity-100 visible">
          <Hero isMobile={isMobile} />

          <IpInfrastructure />

          <SoneiumAlignment />

          <section id="propuesta" className="relative z-20 scroll-mt-28 opacity-100 visible overflow-x-clip">
            <PropuestaValor />
          </section>

          <Ecosistema />

          <Roadmap />

          <Whitepaper />

          <PayMakerSection />

          <AniMakerSection />

          <ClosingCta />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
