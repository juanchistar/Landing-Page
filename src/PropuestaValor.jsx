import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ShieldCheck, Wallet, Zap } from "lucide-react";

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18 } },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function PropuestaValor() {
  const { t } = useTranslation();

  const cards = [
    {
      key: "ownership",
      icon: ShieldCheck,
      title: t("propuesta.cards.ownership.title"),
      text: t("propuesta.cards.ownership.text"),
      accent: "from-violet-500 to-fuchsia-500",
      glow: "group-hover:shadow-violet-500/20",
    },
    {
      key: "earnings",
      icon: Wallet,
      title: t("propuesta.cards.earnings.title"),
      text: t("propuesta.cards.earnings.text"),
      accent: "from-fuchsia-500 to-pink-500",
      glow: "group-hover:shadow-fuchsia-500/20",
    },
    {
      key: "speed",
      icon: Zap,
      title: t("propuesta.cards.speed.title"),
      text: t("propuesta.cards.speed.text"),
      accent: "from-cyan-400 to-blue-500",
      glow: "group-hover:shadow-cyan-500/20",
    },
  ];

  return (
    <div className="relative mx-auto max-w-7xl px-6 py-28">
      {/* Glow de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-700/10 blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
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
        variants={grid}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="grid gap-6 md:grid-cols-3"
      >
        {cards.map(({ key, icon: Icon, title, text, accent, glow }) => (
          <motion.article
            key={key}
            variants={card}
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 p-8 shadow-2xl shadow-transparent backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/20 ${glow}`}
          >
            {/* Línea de brillo superior */}
            <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent} opacity-50`} />

            <div
              className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${accent} shadow-lg`}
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
