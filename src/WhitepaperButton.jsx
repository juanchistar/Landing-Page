import { useTranslation } from "react-i18next";
import { FileText, ExternalLink } from "lucide-react";

export default function WhitepaperButton({ className = "" }) {
  const { t, i18n } = useTranslation();

  // Detección dinámica del idioma activo (inglés o español)
  const currentLang = (i18n.resolvedLanguage || i18n.language || "en").toLowerCase();
  const isEn = currentLang.startsWith("en");

  // Rutas dinámicas según idioma activo
  const href = isEn ? "/whitepaper_en.pdf" : "/whitepaper_es.pdf";
  const downloadFilename = isEn ? "BlockMaker_Whitepaper_EN.pdf" : "BlockMaker_Whitepaper_ES.pdf";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      download={downloadFilename}
      className={`group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-violet-600 bg-[length:200%_auto] px-8 py-4 text-base font-semibold text-white shadow-[0_0_35px_-8px_rgba(6,182,212,0.6)] transition-all duration-300 hover:bg-right hover:shadow-[0_0_50px_-5px_rgba(59,130,246,0.8)] hover:-translate-y-0.5 active:translate-y-0 ${className}`}
    >
      {/* Efecto de resplandor / sweep brillante */}
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

      {/* Ícono de documento */}
      <FileText className="relative h-5 w-5 text-cyan-200 transition-transform duration-300 group-hover:scale-110" />

      {/* Texto dinámico traducido */}
      <span className="relative tracking-wide">
        {t("whitepaper.readButton")}
      </span>

      {/* Indicador de apertura en nueva pestaña */}
      <ExternalLink className="relative h-4 w-4 text-cyan-300/80 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
    </a>
  );
}
