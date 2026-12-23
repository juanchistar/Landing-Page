import { useMemo } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Upload, Gamepad2, SlidersHorizontal, Sparkles, Box } from "lucide-react";

export default function AniMakerSection() {
  const { t } = useTranslation();

  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth < 768 ||
      (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches)
    );
  }, []);

  const cards = [
    {
      key: "c1",
      step: "01",
      icon: Upload,
      accent: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
      stepBadge: "border-cyan-500/25 bg-cyan-500/10 text-cyan-300",
      title: t("animaker.cards.c1.title"),
      desc: t("animaker.cards.c1.desc"),
    },
    {
      key: "c2",
      step: "02",
      icon: Gamepad2,
      accent: "text-sky-300 border-sky-500/30 bg-sky-500/10",
      stepBadge: "border-sky-500/25 bg-sky-500/10 text-sky-300",
      title: t("animaker.cards.c2.title"),
      desc: t("animaker.cards.c2.desc"),
    },
    {
      key: "c3",
      step: "03",
      icon: SlidersHorizontal,
      accent: "text-blue-300 border-blue-500/30 bg-blue-500/10",
      stepBadge: "border-blue-500/25 bg-blue-500/10 text-blue-300",
      title: t("animaker.cards.c3.title"),
      desc: t("animaker.cards.c3.desc"),
    },
    {
      key: "c4",
      step: "04",
      icon: Sparkles,
      accent: "text-violet-300 border-violet-500/30 bg-violet-500/10",
      stepBadge: "border-violet-500/25 bg-violet-500/10 text-violet-300",
      title: t("animaker.cards.c4.title"),
      desc: t("animaker.cards.c4.desc"),
    },
    {
      key: "c5",
      step: "05",
      icon: Box,
      accent: "text-fuchsia-300 border-fuchsia-500/30 bg-fuchsia-500/10",
      stepBadge: "border-fuchsia-500/25 bg-fuchsia-500/10 text-fuchsia-300",
      title: t("animaker.cards.c5.title"),
      desc: t("animaker.cards.c5.desc"),
    },
  ];

  return (
    <section
      id="animaker"
      className="relative z-20 scroll-mt-28 border-t border-white/5 py-20 lg:py-24 overflow-x-clip"
    >
      {/* Glow ambiental cian/violeta/fucsia */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -z-10 h-[480px] w-[760px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(56,189,248,0.12),rgba(168,85,247,0.1),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={isMobile ? false : { opacity: 0, y: 24 }}
          whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 p-7 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-md"
        >
          {/* Línea superior con gradiente */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-400"
          />

          <div className="text-center max-w-4xl mx-auto">
            {/* Identificador AniMaker + Consigna + SOON */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="https://play.blockmaker.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 px-3.5 py-1.5 transition-colors hover:border-cyan-400/40"
              >
                <img
                  src="/animaker-logo.png"
                  alt="AniMaker"
                  className="animaker-logo-float h-5 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-110"
                />
                <span className="text-xs font-bold tracking-wider uppercase text-white group-hover:text-cyan-200 transition-colors">
                  AniMaker
                </span>
              </a>

              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <span>{t("animaker.badge")}</span>
                <span className="rounded-full border border-fuchsia-400/40 bg-fuchsia-500/20 px-2 py-0.5 text-[10px] font-bold tracking-widest text-fuchsia-200">
                  {t("animaker.status")}
                </span>
              </div>
            </div>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.15] [text-wrap:balance]">
              AniMaker{" "}
              <span className="text-cyan-400">→</span>{" "}
              <span className="bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
                BlockMaker
              </span>{" "}
              <span className="text-violet-400">→</span>{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                PayMaker
              </span>
            </h2>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-slate-400">
              Powered by Soneium
            </div>

            <p className="mt-5 mx-auto max-w-3xl text-base sm:text-lg leading-relaxed text-slate-300">
              {t("animaker.subtitle")}
            </p>
          </div>

          {/* Logo principal de AniMaker grande y centrado previo a las tarjetas */}
          <div className="my-8 sm:my-10 flex justify-center">
            <a
              href="https://play.blockmaker.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center"
            >
              <img
                src="/animaker-logo-full.png"
                alt="AniMaker"
                className="animaker-logo-float h-40 sm:h-48 lg:h-56 w-auto max-w-full object-contain select-none drop-shadow-[0_0_28px_rgba(56,189,248,0.22)] transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          </div>

          {/* 5 Tarjetas del flujo */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.key}
                  className="flex flex-col rounded-2xl border border-white/10 bg-slate-950/70 p-5 transition-colors duration-200 hover:border-white/20"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${card.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${card.stepBadge}`}
                    >
                      {card.step}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[15px] font-semibold text-white leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
