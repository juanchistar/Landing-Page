import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { PenTool, Network, Printer, ArrowRight } from "lucide-react";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Ecosistema() {
  const { t } = useTranslation();

  const steps = [
    {
      step: "01",
      tag: t("ecosistema.steps.creation.tag"),
      title: t("ecosistema.steps.creation.title"),
      description: t("ecosistema.steps.creation.description"),
      icon: PenTool,
      gradient: "from-violet-500 to-indigo-500",
      glow: "shadow-violet-500/20",
      borderGlow: "group-hover:border-violet-500/50",
    },
    {
      step: "02",
      tag: t("ecosistema.steps.onchain.tag"),
      title: t("ecosistema.steps.onchain.title"),
      description: t("ecosistema.steps.onchain.description"),
      icon: Network,
      gradient: "from-fuchsia-500 to-pink-500",
      glow: "shadow-fuchsia-500/20",
      borderGlow: "group-hover:border-fuchsia-500/50",
    },
    {
      step: "03",
      tag: t("ecosistema.steps.fabrication.tag"),
      title: t("ecosistema.steps.fabrication.title"),
      description: t("ecosistema.steps.fabrication.description"),
      icon: Printer,
      gradient: "from-cyan-400 to-teal-400",
      glow: "shadow-cyan-500/20",
      borderGlow: "group-hover:border-cyan-400/50",
    },
  ];

  return (
    <section id="ecosistema" className="relative scroll-mt-16 border-t border-white/5 py-28 overflow-hidden">
      {/* Glow ambiental de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-1/4 top-1/2 -z-10 h-[450px] w-[550px] -translate-y-1/2 rounded-full bg-cyan-600/10 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/4 top-1/3 -z-10 h-[400px] w-[500px] -translate-y-1/2 rounded-full bg-violet-700/10 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-6">
        {/* Cabecera de la sección */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1 text-xs font-semibold tracking-wider uppercase text-violet-300">
            {t("ecosistema.eyebrow")}
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {t("ecosistema.titlePrefix")}{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              {t("ecosistema.titleHighlight")}
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            {t("ecosistema.subtitle")}
          </p>
        </motion.div>

        {/* Flujo de 3 pasos */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative grid gap-8 lg:grid-cols-3"
        >
          {/* Línea horizontal conectora (visible en desktop) */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[15%] right-[15%] top-6 hidden h-[2px] bg-gradient-to-r from-violet-500/40 via-fuchsia-500/40 to-cyan-500/40 lg:block"
          />

          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                variants={cardVariants}
                className="group relative flex flex-col"
              >
                {/* Indicador de paso superior */}
                <div className="relative z-10 mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${item.gradient} font-mono text-base font-bold text-white shadow-lg ${item.glow}`}
                    >
                      {item.step}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {item.tag}
                    </span>
                  </div>

                  {/* Flecha conectora entre pasos (visible en desktop, salvo el último) */}
                  {index < steps.length - 1 && (
                    <div className="hidden text-slate-600 transition-colors group-hover:text-slate-400 lg:block">
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  )}
                </div>

                {/* Tarjeta Glassmorphic */}
                <div
                  className={`relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 p-8 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900/60 ${item.borderGlow}`}
                >
                  {/* Línea superior con gradiente sutil */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${item.gradient} opacity-40 group-hover:opacity-100 transition-opacity`}
                  />

                  <div>
                    {/* Contenedor del ícono */}
                    <div
                      className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white transition-transform duration-300 group-hover:scale-110"
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>

                    <h3 className="mb-3 text-xl font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                    <p className="leading-relaxed text-slate-400 text-sm sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  {/* Detalle decorativo inferior */}
                  <div className="mt-6 flex items-center gap-2 pt-4 border-t border-white/5 text-xs font-medium text-slate-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80 animate-pulse" />
                    <span>{t("ecosistema.phaseVerified", { step: item.step })}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
