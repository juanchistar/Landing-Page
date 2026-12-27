import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { X, ShieldCheck, FileText, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LegalModal({ isOpen, onClose, type }) {
  const { t } = useTranslation();

  // Cerrar con tecla Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !type) return null;

  // Iconos por tipo de documento
  const icons = {
    terms: FileText,
    privacy: ShieldCheck,
    disclaimer: AlertTriangle,
  };

  const Icon = icons[type] || FileText;

  const title = t(`legal.${type}.title`);
  const lastUpdated = t(`legal.${type}.lastUpdated`);
  const sections = t(`legal.${type}.sections`, { returnObjects: true }) || [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop con desenfoque */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        />

        {/* Contenedor del Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col w-full max-w-3xl max-h-[85vh] overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 shadow-2xl backdrop-blur-2xl text-slate-100 z-10"
        >
          {/* Línea superior con gradiente Web3 */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400" />

          {/* Cabecera del Modal */}
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  {t("legal.badge")}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-white">{title}</h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
              aria-label={t("legal.modalClose")}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Contenido scrolleable */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 text-slate-300">
            <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-white/5">
              <span>{lastUpdated}</span>
              <span className="text-violet-400 font-mono">Soneium L2 Protocol</span>
            </div>

            {Array.isArray(sections) &&
              sections.map((sec, idx) => (
                <div key={idx} className="space-y-2">
                  <h4 className="text-base font-semibold text-white tracking-wide">
                    {sec.heading}
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                    {sec.content}
                  </p>
                </div>
              ))}
          </div>

          {/* Pie del Modal */}
          <div className="flex items-center justify-between gap-3 border-t border-white/10 px-6 py-4 bg-slate-950/40">
            {(type === "privacy" || type === "terms") ? (
              <a
                href={`/${type}`}
                className="text-xs sm:text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                {t("legal.openFullPage")}
              </a>
            ) : (
              <span />
            )}
            <button
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-slate-200 transition-all hover:bg-white/10 hover:text-white"
            >
              {t("legal.modalClose")}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
