import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Terminal, Rocket, Coins, Network, Sparkles } from "lucide-react";

export default function Roadmap() {
  const { t } = useTranslation();

  const phases = [
    {
      key: "p1",
      number: 1,
      icon: Terminal,
      gradient: "from-cyan-400 to-blue-500",
      glow: "shadow-cyan-500/20",
      borderGlow: "group-hover:border-cyan-400/50",
    },
    {
      key: "p2",
      number: 2,
      icon: Rocket,
      gradient: "from-violet-500 to-fuchsia-500",
      glow: "shadow-violet-500/20",
      borderGlow: "group-hover:border-violet-500/50",
    },
    {
      key: "p3",
      number: 3,
      icon: Coins,
      gradient: "from-fuchsia-500 to-pink-500",
      glow: "shadow-fuchsia-500/20",
      borderGlow: "group-hover:border-fuchsia-500/50",
    },
    {
      key: "p4",
      number: 4,
      icon: Network,
      gradient: "from-cyan-400 to-teal-400",
      glow: "shadow-cyan-500/20",
      borderGlow: "group-hover:border-cyan-400/50",
    },
  ];

  return (
    <section
      id="roadmap"
      className="relative scroll-mt-16 border-t border-white/5 py-32 overflow-hidden"
    >
      {/* Glows ambientales de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/3 top-1/3 -z-10 h-[550px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-700/10 blur-[150px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-1/4 top-2/3 -z-10 h-[500px] w-[550px] rounded-full bg-cyan-600/10 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-6">
        {/* Cabecera central */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-24 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1 text-xs font-semibold tracking-wider uppercase text-violet-300">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            {t("roadmap.eyebrow")}
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {t("roadmap.titlePrefix")}{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              {t("roadmap.titleHighlight")}
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            {t("roadmap.subtitle")}
          </p>
        </motion.div>

        {/* Línea de Tiempo Vertical */}
        <div className="relative">
          {/* Eje vertical luminoso (centrado en desktop, a la izquierda en mobile) */}
          <div
            aria-hidden
            className="absolute left-6 top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyan-400/60 via-violet-500/60 to-cyan-400/40 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="flex flex-col gap-12 lg:gap-16">
            {phases.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;
              const phaseLabel = t("roadmap.phaseLabel", { n: item.number });
              const title = t(`roadmap.phases.${item.key}.title`);
              const bullets = t(`roadmap.phases.${item.key}.items`, { returnObjects: true });

              return (
                <div
                  key={item.key}
                  className="relative flex flex-col lg:flex-row items-center"
                >
                  {/* Nodo central luminoso sobre el eje */}
                  <div className="absolute left-6 -translate-x-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-slate-950 shadow-xl lg:left-1/2">
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-lg ${item.glow}`}
                    >
                      <Icon className="h-4 w-4 text-white" />
                    </span>
                  </div>

                  {/* Tarjeta con animación alternada (Izquierda / Derecha en desktop) */}
                  <div
                    className={`w-full lg:w-1/2 pl-16 pr-0 lg:pl-0 ${
                      isEven ? "lg:pr-14" : "lg:pl-14 lg:order-2"
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-7 sm:p-8 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900/70 ${item.borderGlow}`}
                    >
                      {/* Borde superior sutil con gradiente */}
                      <div
                        className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${item.gradient} opacity-50 group-hover:opacity-100 transition-opacity`}
                      />

                      {/* Header de la tarjeta únicamente con el título de la Fase */}
                      <div className="mb-5 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-white">
                          {phaseLabel}
                        </span>
                        <span className="text-slate-600">/</span>
                        <h3 className="text-lg font-bold tracking-tight text-white">
                          {title}
                        </h3>
                      </div>

                      {/* Lista de viñetas en text-gray-300 */}
                      <ul className="space-y-3">
                        {Array.isArray(bullets) &&
                          bullets.map((bullet, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 text-sm leading-relaxed text-gray-300"
                            >
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r ${item.gradient}`}
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Marca de agua / balance en el lado opuesto en desktop */}
                  <div
                    className={`hidden lg:block lg:w-1/2 ${
                      isEven ? "lg:order-2 lg:pl-14" : "lg:order-1 lg:pr-14 text-right"
                    }`}
                  >
                    <span className="font-mono text-4xl font-extrabold tracking-widest text-slate-800 select-none">
                      {phaseLabel}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
