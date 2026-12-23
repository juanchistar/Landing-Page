import { useMemo } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Lock,
  Fingerprint,
  ShieldCheck,
  Printer,
  Sparkles,
  Rocket,
  FileText,
  ArrowUpRight,
  Cpu,
} from "lucide-react";

const DAPP_URL = (import.meta.env.VITE_DAPP_URL || "https://app.blockmaker.xyz").replace("://www.", "://");

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function IpInfrastructure() {
  const { t } = useTranslation();

  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth < 768 ||
      (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches)
    );
  }, []);

  const pillars = [
    {
      key: "storage",
      icon: Lock,
      badge: t("infrastructure.cards.storage.badge"),
      title: t("infrastructure.cards.storage.title"),
      description: t("infrastructure.cards.storage.description"),
      accent: "from-violet-500 via-indigo-500 to-purple-500",
      iconBg: "bg-violet-500/10 border-violet-500/30 text-violet-300",
      badgeStyle: "border-violet-500/30 bg-violet-500/10 text-violet-300",
      dotColor: "bg-violet-400",
      borderGlow: "lg:hover:border-violet-500/40",
      footerLeft: "Soneium L2 · ERC-1155",
      footerRight: "IPFS · Signature Gate",
    },
    {
      key: "watermarking",
      icon: Fingerprint,
      badge: t("infrastructure.cards.watermarking.badge"),
      title: t("infrastructure.cards.watermarking.title"),
      description: t("infrastructure.cards.watermarking.description"),
      accent: "from-fuchsia-500 via-pink-500 to-rose-500",
      iconBg: "bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-300",
      badgeStyle: "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300",
      dotColor: "bg-fuchsia-400",
      borderGlow: "lg:hover:border-fuchsia-500/40",
      footerLeft: "Audit Provenance",
      footerRight: "Sub-Tolerance Mesh",
    },
    {
      key: "licensing",
      icon: ShieldCheck,
      badge: t("infrastructure.cards.licensing.badge"),
      title: t("infrastructure.cards.licensing.title"),
      description: t("infrastructure.cards.licensing.description"),
      accent: "from-cyan-400 via-sky-500 to-blue-500",
      iconBg: "bg-cyan-500/10 border-cyan-500/30 text-cyan-300",
      badgeStyle: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
      dotColor: "bg-cyan-400",
      borderGlow: "lg:hover:border-cyan-500/40",
      footerLeft: "ERC-2981 Standard",
      footerRight: "97.5% Split · On-Chain",
    },
    {
      key: "streaming",
      icon: Printer,
      badge: t("infrastructure.cards.streaming.badge"),
      title: t("infrastructure.cards.streaming.title"),
      description: t("infrastructure.cards.streaming.description"),
      accent: "from-emerald-400 via-teal-500 to-cyan-500",
      iconBg: "bg-teal-500/10 border-teal-500/30 text-teal-300",
      badgeStyle: "border-teal-500/30 bg-teal-500/10 text-teal-300",
      dotColor: "bg-teal-400",
      borderGlow: "lg:hover:border-teal-500/40",
      footerLeft: "Roadmap · Enterprise",
      footerRight: "G-Code / Machine Stream",
    },
  ];

  return (
    <section
      id="infrastructure"
      className="relative z-10 scroll-mt-28 border-t border-white/5 py-24 lg:py-28 overflow-x-clip"
    >
      {/* Glows ambientales de fondo ligeros */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-1/3 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(124,58,237,0.14),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-10 top-2/3 -z-10 h-[380px] w-[450px] bg-[radial-gradient(closest-side,rgba(6,182,212,0.12),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Cabecera de la sección */}
        <motion.div
          initial={isMobile ? false : { opacity: 0, y: 24 }}
          whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          {/* Badge / Eyebrow */}
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-300 backdrop-blur-md">
            <Cpu className="h-3.5 w-3.5 text-cyan-400" />
            {t("infrastructure.eyebrow")}
          </div>

          {/* Título H2 */}
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.15]">
            {t("infrastructure.titleLine1")}{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              {t("infrastructure.titleHighlight")}
            </span>
          </h2>

          {/* Subtítulo */}
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300">
            {t("infrastructure.subtitle")}
          </p>
        </motion.div>

        {/* Grilla 2x2 de los 4 Pilares */}
        <motion.div
          variants={isMobile ? undefined : containerVariants}
          initial={isMobile ? false : "hidden"}
          whileInView={isMobile ? undefined : "show"}
          viewport={{ once: true, amount: "some" }}
          className="grid gap-6 md:grid-cols-2 lg:gap-8"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.key}
                variants={isMobile ? undefined : cardVariants}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900/85 p-7 sm:p-9 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-slate-900 ${pillar.borderGlow}`}
              >
                {/* Línea decorativa superior con gradiente */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${pillar.accent} opacity-50 group-hover:opacity-100 transition-opacity duration-300`}
                />

                <div>
                  {/* Fila superior: Ícono y Badge de estado */}
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${pillar.iconBg} shadow-inner transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${pillar.badgeStyle}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${pillar.dotColor}`} />
                      {pillar.badge}
                    </span>
                  </div>

                  {/* Título de la tarjeta */}
                  <h3 className="mt-6 text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-slate-100 transition-colors">
                    {pillar.title}
                  </h3>

                  {/* Descripción técnica */}
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>

                {/* Pie de tarjeta con indicador sutil de mecanismo y estándar */}
                <div className="mt-8 flex items-center justify-between pt-4 border-t border-white/5 text-xs text-slate-500 font-mono">
                  <span>{pillar.footerLeft}</span>
                  <span className="text-slate-600 font-sans group-hover:text-slate-400 transition-colors">
                    {pillar.footerRight}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Callout Strip inferior: Soneium + ERC-2981 & CTAs */}
        <motion.div
          initial={isMobile ? false : { opacity: 0, y: 20 }}
          whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 lg:mt-12 rounded-2xl border border-white/10 bg-gradient-to-r from-violet-950/40 via-slate-900/90 to-cyan-950/40 p-6 sm:p-8 backdrop-blur-md shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left"
        >
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-3">
              <a
                href="https://soneium.org"
                target="_blank"
                rel="noopener noreferrer"
                title="Soneium Official Website"
                aria-label="Soneium"
                className="inline-flex items-center opacity-85 hover:opacity-100 transition-opacity p-1"
              >
                <img
                  src="/one-line-white.svg"
                  alt="Soneium"
                  className="h-3.5 sm:h-4 w-auto object-contain pointer-events-none select-none"
                />
              </a>
              <span className="hidden sm:inline-block h-3.5 w-px bg-white/20" aria-hidden="true" />
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                </span>
                {t("infrastructure.callout.badge")}
              </div>
            </div>

            <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              {t("infrastructure.callout.title")}
            </h4>

            <p className="mt-1 text-sm text-slate-400 leading-relaxed">
              {t("infrastructure.callout.description")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href={DAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(139,92,246,0.6)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] pointer-events-auto touch-manipulation cursor-pointer"
            >
              <Rocket className="h-4 w-4 pointer-events-none" />
              <span className="pointer-events-none">{t("infrastructure.callout.primaryCta")}</span>
              <ArrowUpRight className="h-3.5 w-3.5 pointer-events-none opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href="#whitepaper-addendum"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-white/30 hover:bg-white/10 transition-colors pointer-events-auto touch-manipulation cursor-pointer"
            >
              <FileText className="h-4 w-4 pointer-events-none text-slate-400" />
              <span className="pointer-events-none">{t("infrastructure.callout.secondaryCta")}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
