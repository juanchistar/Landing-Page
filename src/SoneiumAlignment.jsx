import { useMemo } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Sparkles, Zap, Gamepad2, ArrowRight } from "lucide-react";

export default function SoneiumAlignment() {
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
      key: "merchandise",
      icon: Sparkles,
      badge: t("soneiumAlignment.pillars.merchandise.badge"),
      title: t("soneiumAlignment.pillars.merchandise.title"),
      description: t("soneiumAlignment.pillars.merchandise.copy"),
      footer: t("soneiumAlignment.pillars.merchandise.footer"),
      statusLabel: t("soneiumAlignment.pillars.merchandise.statusLabel"),
      statusHref: "#infrastructure",
      accent: "from-fuchsia-500 via-pink-500 to-rose-500",
      iconBg: "bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-300",
      badgeStyle: "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300",
      dotColor: "bg-fuchsia-400",
      borderGlow: "lg:hover:border-fuchsia-500/40",
    },
    {
      key: "onboarding",
      icon: Zap,
      badge: t("soneiumAlignment.pillars.onboarding.badge"),
      title: t("soneiumAlignment.pillars.onboarding.title"),
      description: t("soneiumAlignment.pillars.onboarding.copy"),
      footer: t("soneiumAlignment.pillars.onboarding.footer"),
      statusLabel: t("soneiumAlignment.pillars.onboarding.statusLabel"),
      statusHref: "#paymaker",
      accent: "from-cyan-400 via-sky-500 to-blue-500",
      iconBg: "bg-cyan-500/10 border-cyan-500/30 text-cyan-300",
      badgeStyle: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
      dotColor: "bg-cyan-400",
      borderGlow: "lg:hover:border-cyan-500/40",
    },
    {
      key: "tokenRoadmap",
      icon: Gamepad2,
      badge: t("soneiumAlignment.pillars.tokenRoadmap.badge"),
      title: t("soneiumAlignment.pillars.tokenRoadmap.title"),
      description: t("soneiumAlignment.pillars.tokenRoadmap.copy"),
      footer: t("soneiumAlignment.pillars.tokenRoadmap.footer"),
      statusLabel: t("soneiumAlignment.pillars.tokenRoadmap.statusLabel"),
      statusHref: "#roadmap",
      accent: "from-violet-500 via-indigo-500 to-purple-500",
      iconBg: "bg-violet-500/10 border-violet-500/30 text-violet-300",
      badgeStyle: "border-violet-500/30 bg-violet-500/10 text-violet-300",
      dotColor: "bg-violet-400",
      borderGlow: "lg:hover:border-violet-500/40",
    },
  ];

  return (
    <section
      id="soneium-alignment"
      className="relative z-20 scroll-mt-28 border-t border-white/5 py-20 lg:py-24 overflow-x-clip"
    >
      {/* Glows ambientales de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(168,85,247,0.12),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-1/4 top-1/3 -z-10 h-[380px] w-[500px] bg-[radial-gradient(closest-side,rgba(6,182,212,0.10),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Encabezado del bloque de alineación */}
        <motion.div
          initial={isMobile ? false : { opacity: 0, y: 20 }}
          whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          {/* Eyebrow con logotipo de Soneium y pulso */}
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-300 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
            </span>
            <img
              src="/one-line-white.svg"
              alt="Soneium"
              className="h-3.5 w-auto object-contain pointer-events-none select-none opacity-90 mr-1"
            />
            <span className="h-3 w-px bg-violet-500/30 mx-0.5" aria-hidden="true" />
            <span>{t("soneiumAlignment.eyebrow")}</span>
          </div>

          {/* Titular Principal */}
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl max-w-4xl mx-auto leading-tight">
            {t("soneiumAlignment.title")}
          </h2>

          {/* Lead Copy explicativo */}
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300 max-w-3xl mx-auto font-normal">
            {t("soneiumAlignment.lead")}
          </p>
        </motion.div>

        {/* Grilla de 3 Pilares Compactos de Alineación */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.key}
                initial={isMobile ? false : { opacity: 0, y: 24 }}
                whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: isMobile ? 0 : idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900/85 p-7 sm:p-8 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-slate-900 ${pillar.borderGlow}`}
              >
                {/* Línea decorativa superior con gradiente */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${pillar.accent} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                />

                <div>
                  {/* Fila superior: Ícono y Badge */}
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

                  {/* Título */}
                  <h3 className="mt-6 text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-slate-100 transition-colors">
                    {pillar.title}
                  </h3>

                  {/* Copy explicativo */}
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>

                {/* Pie de tarjeta con indicador de estándar */}
                <div className="mt-8 flex items-center justify-between pt-4 border-t border-white/5 text-xs text-slate-500 font-mono">
                  <span>{pillar.footer}</span>
                  <a
                    href={pillar.statusHref}
                    className="text-slate-400 font-sans hover:text-cyan-300 transition-colors inline-flex items-center gap-1"
                  >
                    {pillar.statusLabel}
                    <ArrowRight className="h-3 w-3 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
