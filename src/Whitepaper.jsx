import { useMemo } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { BookOpen, Shield, Database, Cpu } from "lucide-react";
import WhitepaperButton from "./WhitepaperButton";
import TestnetContractCard from "./TestnetContractCard";

export default function Whitepaper() {
  const { t } = useTranslation();

  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth < 768 ||
      (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches)
    );
  }, []);

  return (
    <section
      id="whitepaper"
      className="relative z-10 scroll-mt-28 border-t border-white/5 py-20 lg:py-24 overflow-x-clip"
    >
      {/* Glow ambiental central con radial-gradient (0 costo de GPU blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(124,58,237,0.16),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-1/3 top-1/4 -z-10 h-[350px] w-[450px] bg-[radial-gradient(closest-side,rgba(6,182,212,0.12),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Tarjeta Ancha de Arquitectura */}
        <motion.div
          initial={isMobile ? false : { opacity: 0, y: 28 }}
          whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-8 sm:p-14 lg:p-16 text-center shadow-2xl"
        >
          {/* Línea superior con gradiente de marca */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
          />

          {/* Badge superior */}
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-300">
            <span className="pointer-events-none h-2 w-2 rounded-full bg-violet-400" />
            {t("whitepaper.badge")}
          </div>

          {/* Ícono grande central de Libro/Documento */}
          <div className="pointer-events-none mx-auto mb-8 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-xl shadow-violet-500/30">
            <BookOpen className="h-10 w-10 text-white" />
          </div>

          {/* Título de la sección */}
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t("whitepaper.titlePrefix")}{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              {t("whitepaper.titleHighlight")}
            </span>
          </h2>

          {/* Texto explicativo breve */}
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
            {t("whitepaper.text")}
          </p>

          {/* Pills / Badges de especificaciones técnicas */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-400">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
              <Cpu className="pointer-events-none h-3.5 w-3.5 text-cyan-400" /> {t("whitepaper.specs.execution")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
              <Database className="pointer-events-none h-3.5 w-3.5 text-violet-400" /> {t("whitepaper.specs.storage")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
              <Shield className="pointer-events-none h-3.5 w-3.5 text-fuchsia-400" /> {t("whitepaper.specs.royalty")}
            </span>
          </div>

          {/* Bloque interactivo del Contrato Verificado ERC-1155 en Soneium Minato */}
          <TestnetContractCard />

          {/* Botón principal de lectura / descarga con idioma dinámico */}
          <div className="relative z-30 mt-10 flex justify-center pointer-events-auto">
            <WhitepaperButton />
          </div>
        </motion.div>
      </div>
    </section>
  );
}