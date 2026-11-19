import { useMemo } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Terminal, Rocket, Coins, Network, Sparkles } from "lucide-react";

export default function Roadmap() {
  const { t } = useTranslation();

  // En dispositivos móviles / táctiles evitamos animaciones de scroll que recalculen capas
  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth < 768 ||
      (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches)
    );
  }, []);

  const phases = [
    {
      key: "p1",
      number: 1,
      icon: Terminal,
      gradient: "from-cyan-400 to-blue-500",
      glow: "shadow-cyan-500/20",
      borderGlow: "lg:group-hover:border-cyan-400/50",
    },
    {
      key: "p2",
      number: 2,
      icon: Rocket,
      gradient: "from-violet-500 to-fuchsia-500",
      glow: "shadow-violet-500/20",
      borderGlow: "lg:group-hover:border-violet-500/50",
    },
    {
      key: "p3",
      number: 3,
      icon: Coins,
      gradient: "from-fuchsia-500 to-pink-500",
      glow: "shadow-fuchsia-500/20",
      borderGlow: "lg:group-hover:border-fuchsia-500/50",
    },
    {
      key: "p4",
      number: 4,
      icon: Network,
      gradient: "from-cyan-400 to-teal-400",
      glow: "shadow-cyan-500/20",
      borderGlow: "lg:group-hover:border-cyan-400/50",
    },
  ];

  return (
    <section
      id="roadmap"
      className="relative z-10 scroll-mt-28 border-t border-white/5 py-28 lg:py-32 overflow-x-clip"
    >
      {/* Glows ambientales ligeros con radial-gradient (0 costo de GPU blur en mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/3 top-1/3 -z-10 h-[500px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(109,40,217,0.14),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-1/4 top-2/3 -z-10 h-[450px] w-[500px] bg-[radial-gradient(closest-side,rgba(8,145,178,0.12),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Cabecera central */}
        <motion.div
          initial={isMobile ? false : { opacity: 0, y: 24 }}
          whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-20 lg:mb-24 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1 text-xs font-semibold tracking-wider uppercase text-violet-300">
            <Sparkles className="pointer-events-none h-3.5 w-3.5 text-cyan-400" />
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
          {/* Eje vertical luminoso (100% decorativo e inerte a eventos táctiles) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute left-6 top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyan-400/60 via-violet-500/60 to-cyan-400/40 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="flex flex-col gap-10 lg:gap-16">
            {phases.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;
              const phaseLabel = t("roadmap.phaseLabel", { n: item.number });
              const title = t(`roadmap.phases.${item.key}.title`);
              const bullets = t(`roadmap.phases.${item.key}.items`, { returnObjects: true });

              return (
                <div
                  key={item.key}
                  className="relative flex flex-col lg:flex-row lg:items-center"
                >
                  {/* Nodo central luminoso sobre el eje (con top definido y pointer-events-none) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute left-6 top-6 -translate-x-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-slate-950 shadow-xl lg:top-1/2 lg:-translate-y-1/2 lg:left-1/2"
                  >
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-lg ${item.glow}`}
                    >
                      <Icon className="h-4 w-4 text-white" />
                    </span>
                  </div>

                  {/* Contenedor de la tarjeta */}
                  <div
                    className={`w-full lg:w-1/2 pl-16 pr-0 lg:pl-0 ${
                      isEven ? "lg:pr-14" : "lg:pl-14 lg:order-2"
                    }`}
                  >
                    <motion.div
                      initial={isMobile ? false : { opacity: 0, y: 24 }}
                      whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900 p-6 sm:p-8 shadow-2xl transition-colors duration-200 ${item.borderGlow}`}
                    >
                      {/* Borde superior sutil con gradiente */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none select-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${item.gradient} opacity-60 lg:group-hover:opacity-100 transition-opacity`}
                      />

                      {/* Header de la tarjeta con el título de la Fase */}
                      <div className="mb-5 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-white">
                          {phaseLabel}
                        </span>
                        <span className="text-slate-600 select-none">/</span>
                        <h3 className="text-lg font-bold tracking-tight text-white">
                          {title}
                        </h3>
                      </div>

                      {/* Lista de viñetas */}
                      <ul className="space-y-3">
                        {Array.isArray(bullets) &&
                          bullets.map((bullet, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 text-sm leading-relaxed text-gray-300"
                            >
                              <span
                                aria-hidden="true"
                                className={`pointer-events-none mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r ${item.gradient}`}
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Marca de agua decorativa en el lado opuesto en desktop */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none select-none hidden lg:block lg:w-1/2 ${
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
