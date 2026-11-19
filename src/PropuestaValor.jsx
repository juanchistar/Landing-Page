import { useMemo } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ShieldCheck, Wallet, Zap } from "lucide-react";

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function PropuestaValor() {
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
      key: "ownership",
      icon: ShieldCheck,
      title: t("propuesta.cards.ownership.title"),
      text: t("propuesta.cards.ownership.text"),
      accent: "from-violet-500 to-fuchsia-500",
      glow: "lg:group-hover:shadow-violet-500/20",
    },
    {
      key: "earnings",
      icon: Wallet,
      title: t("propuesta.cards.earnings.title"),
      text: t("propuesta.cards.earnings.text"),
      accent: "from-fuchsia-500 to-pink-500",
      glow: "lg:group-hover:shadow-fuchsia-500/20",
    },
    {
      key: "speed",
      icon: Zap,
      title: t("propuesta.cards.speed.title"),
      text: t("propuesta.cards.speed.text"),
      accent: "from-cyan-400 to-blue-500",
      glow: "lg:group-hover:shadow-cyan-500/20",
    },
  ];

  return (
    <div className="relative mx-auto max-w-7xl px-6 py-28 overflow-x-clip">
      {/* Glow de fondo con radial-gradient (0 costo de GPU blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(109,40,217,0.12),transparent)]"
      />

      <motion.div
        initial={isMobile ? false : { opacity: 0, y: 24 }}
        whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-16 max-w-2xl text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
          {t("propuesta.eyebrow")}
        </span>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {t("propuesta.titlePrefix")}{" "}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            BlockMaker
          </span>
        </h2>
        <p className="mt-4 text-lg text-slate-400">
          {t("propuesta.subtitle")}
        </p>
      </motion.div>

      <motion.div
        variants={isMobile ? undefined : grid}
        initial={isMobile ? false : "hidden"}
        whileInView={isMobile ? undefined : "show"}
        viewport={{ once: true, amount: "some" }}
        className="grid gap-6 md:grid-cols-3"
      >
        {cards.map(({ key, icon: Icon, title, text, accent, glow }) => (
          <motion.article
            key={key}
            variants={isMobile ? undefined : card}
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900 p-8 shadow-2xl transition-colors duration-200 lg:hover:border-white/20 ${glow}`}
          >
            {/* Línea de brillo superior */}
            <div
              aria-hidden="true"
              className={`pointer-events-none select-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent} opacity-50`}
            />

            <div
              className={`pointer-events-none mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${accent} shadow-lg`}
            >
              <Icon className="h-6 w-6 text-white" />
            </div>

            <h3 className="mb-3 text-xl font-semibold text-white">{title}</h3>
            <p className="leading-relaxed text-slate-400">{text}</p>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}
