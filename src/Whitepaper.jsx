import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  BookOpen,
  Shield,
  Database,
  Cpu,
  ShieldCheck,
  Fingerprint,
  Layers,
  ExternalLink,
  Lock,
} from "lucide-react";
import WhitepaperButton from "./WhitepaperButton";
import TestnetContractCard from "./TestnetContractCard";

export default function Whitepaper() {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState("core"); // "core" | "addendum"

  const currentLang = (i18n.resolvedLanguage || i18n.language || "en").toLowerCase();
  const isEn = currentLang.startsWith("en");

  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth < 768 ||
      (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches)
    );
  }, []);

  // Sincronizar tab si se navega a #whitepaper-addendum desde enlaces o botones
  useEffect(() => {
    const checkHash = () => {
      if (typeof window !== "undefined") {
        const hash = window.location.hash.toLowerCase();
        if (hash.includes("addendum") || hash.includes("anexo")) {
          setActiveTab("addendum");
        }
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  const corePdfPath = isEn ? "/whitepaper_en.pdf" : "/whitepaper_es.pdf";
  const addendumPdfPath = isEn ? "/whitepaper_addendum_ip_en.pdf" : "/whitepaper_addendum_ip_es.pdf";

  return (
    <section
      id="whitepaper"
      className="relative z-10 scroll-mt-28 border-t border-white/5 py-20 lg:py-24 overflow-x-clip"
    >
      <div id="whitepaper-addendum" className="scroll-mt-28" />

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
        {/* Tarjeta Ancha de Documentación Técnica */}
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

          {/* Selector de Pestañas / Tabs: Whitepaper Principal vs. Anexo IP */}
          <div className="mx-auto mb-8 inline-flex items-center p-1.5 rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-md shadow-inner">
            <button
              type="button"
              onClick={() => setActiveTab("core")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "core"
                  ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/25"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>{t("whitepaper.tabs.core")}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("addendum")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "addendum"
                  ? "bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 text-white shadow-lg shadow-violet-500/25"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{t("whitepaper.tabs.addendum")}</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "core" ? (
              /* ==================== VISTA 1: WHITEPAPER PRINCIPAL (v1.1) ==================== */
              <motion.div
                key="core-whitepaper"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
              >
                {/* Badge superior */}
                <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-300">
                  <span className="pointer-events-none h-2 w-2 rounded-full bg-violet-400" />
                  {t("whitepaper.core.badge", { defaultValue: t("whitepaper.badge") })}
                </div>

                {/* Ícono grande central */}
                <div className="pointer-events-none mx-auto mb-8 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-xl shadow-blue-500/30">
                  <BookOpen className="h-10 w-10 text-white" />
                </div>

                {/* Título de la sección */}
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {t("whitepaper.core.titlePrefix", { defaultValue: t("whitepaper.titlePrefix") })}{" "}
                  <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                    {t("whitepaper.core.titleHighlight", { defaultValue: t("whitepaper.titleHighlight") })}
                  </span>
                </h2>

                {/* Texto explicativo breve */}
                <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
                  {t("whitepaper.core.text", { defaultValue: t("whitepaper.text") })}
                </p>

                {/* Pills / Badges de especificaciones técnicas */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-400">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                    <Cpu className="pointer-events-none h-3.5 w-3.5 text-cyan-400" /> {t("whitepaper.core.specs.execution", { defaultValue: t("whitepaper.specs.execution") })}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                    <Database className="pointer-events-none h-3.5 w-3.5 text-violet-400" /> {t("whitepaper.core.specs.storage", { defaultValue: t("whitepaper.specs.storage") })}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                    <Shield className="pointer-events-none h-3.5 w-3.5 text-fuchsia-400" /> {t("whitepaper.core.specs.royalty", { defaultValue: t("whitepaper.specs.royalty") })}
                  </span>
                </div>

                {/* Bloque de arquitectura Core Whitepaper v1.1 */}
                <div className="mt-8 mx-auto max-w-3xl rounded-2xl border border-white/10 bg-slate-950/60 p-6 text-left shadow-inner space-y-5">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-1">
                        {t("whitepaper.core.sections.licensingTitle")}
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {t("whitepaper.core.sections.licensingText")}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex items-start gap-3">
                    <Fingerprint className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                        {t("whitepaper.core.sections.erc8432Title")}
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {t("whitepaper.core.sections.erc8432Text")}
                      </p>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {t("whitepaper.core.sections.profilesText")}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex items-start gap-3">
                    <Layers className="h-5 w-5 text-fuchsia-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-fuchsia-300 mb-2">
                        {t("whitepaper.core.sections.roadmapTitle")}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-slate-300 leading-relaxed">
                        {(t("whitepaper.core.sections.roadmapPhases", { returnObjects: true }) || []).map(
                          (phase, idx) => (
                            <li key={idx}>
                              <span className="font-semibold text-white">{phase.label}</span>{" "}
                              {phase.text}
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex items-start gap-3">
                    <Lock className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {t("whitepaper.core.sections.custodyNote")}
                    </p>
                  </div>
                </div>

                {/* Bloque interactivo del Contrato Verificado ERC-1155 en Soneium Minato */}
                <TestnetContractCard />

                {/* TODO: Regenerar public/whitepaper_en.pdf y public/whitepaper_es.pdf desde la versión v1.1 antes de publicar */}
                {/* Botones de acción del Whitepaper v1.1: Descarga y Lectura directa */}
                <div className="relative z-30 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto">
                  <WhitepaperButton documentType="core" />

                  <a
                    href={corePdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-base font-semibold text-slate-200 hover:border-white/30 hover:bg-white/10 transition-colors pointer-events-auto touch-manipulation cursor-pointer"
                  >
                    <span>{t("whitepaper.core.viewButton")}</span>
                    <ExternalLink className="h-4 w-4 text-slate-400" />
                  </a>
                </div>
              </motion.div>
            ) : (
              /* ==================== VISTA 2: ANEXO DE TOKENIZACIÓN DE IP (SEC. 08) ==================== */
              <motion.div
                key="ip-addendum"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
              >
                {/* Badge superior */}
                <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-fuchsia-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-400" />
                  </span>
                  {t("whitepaper.addendum.badge")}
                </div>

                {/* Ícono grande central */}
                <div className="pointer-events-none mx-auto mb-8 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 text-white shadow-xl shadow-fuchsia-500/30">
                  <Fingerprint className="h-10 w-10 text-white" />
                </div>

                {/* Título de la sección */}
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {t("whitepaper.addendum.titlePrefix")}{" "}
                  <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                    {t("whitepaper.addendum.titleHighlight")}
                  </span>
                </h2>

                {/* Subtítulo del Anexo Técnico */}
                <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
                  {t("whitepaper.addendum.subtitle")}
                </p>

                {/* Pills / Metadatos Técnicos del Anexo Técnico */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-400">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                    <Cpu className="pointer-events-none h-3.5 w-3.5 text-violet-400" /> {t("whitepaper.addendum.specs.protocol")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                    <Layers className="pointer-events-none h-3.5 w-3.5 text-cyan-400" /> {t("whitepaper.addendum.specs.network")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                    <ShieldCheck className="pointer-events-none h-3.5 w-3.5 text-fuchsia-400" /> {t("whitepaper.addendum.specs.standards")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-slate-300 font-medium">
                    <Lock className="pointer-events-none h-3.5 w-3.5 text-emerald-400" /> {t("whitepaper.addendum.specs.status")}
                  </span>
                </div>

                {/* Bloque resumen de alineación y arquitectura de 4 capas */}
                <div className="mt-8 mx-auto max-w-3xl rounded-2xl border border-white/10 bg-slate-950/60 p-6 text-left shadow-inner space-y-4">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-fuchsia-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {t("whitepaper.addendum.summary")}
                    </p>
                  </div>
                  <div className="border-t border-white/10 pt-4 flex items-start gap-3">
                    <Database className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-1">
                        {t("whitepaper.addendum.resilienceTitle")}
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {t("whitepaper.addendum.resilienceText")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Botones de acción del Anexo: Descarga y Lectura directa */}
                <div className="relative z-30 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto">
                  <WhitepaperButton documentType="addendum" />

                  <a
                    href={addendumPdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-base font-semibold text-slate-200 hover:border-white/30 hover:bg-white/10 transition-colors pointer-events-auto touch-manipulation cursor-pointer"
                  >
                    <span>{t("whitepaper.addendum.viewButton")}</span>
                    <ExternalLink className="h-4 w-4 text-slate-400" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}