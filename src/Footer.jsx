import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Mail } from "lucide-react";
import LegalModal from "./LegalModal";
import XTwitterIcon from "./XTwitterIcon";

export default function Footer() {
  const { t } = useTranslation();
  const [activeModal, setActiveModal] = useState(null);

  const legalLinks = [
    { label: t("footer.terms"), type: "terms" },
    { label: t("footer.privacy"), type: "privacy" },
    { label: t("footer.disclaimer"), type: "disclaimer" },
  ];

  const ecosystemLinks = [
    { label: "blockmaker.xyz", href: "https://blockmaker.xyz" },
    { label: "app.blockmaker.xyz", href: "https://app.blockmaker.xyz" },
    { label: "pay.blockmaker.xyz", href: "https://pay.blockmaker.xyz" },
    { label: "play.blockmaker.xyz", href: "https://play.blockmaker.xyz" },
  ];

  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">
        {/* A la izquierda: Copyright y Branding de Soneium con Clear Space (1/2 H) */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <p className="text-sm text-slate-500 text-center md:text-left">
            {t("footer.copyright")}
          </p>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">
              {t("footer.poweredBy")}
            </span>
            <a
              href="https://soneium.org"
              target="_blank"
              rel="noopener noreferrer"
              title={t("footer.soneiumTitle")}
              aria-label={t("footer.soneiumAria")}
              className="inline-flex items-center p-2 rounded-md transition-opacity duration-200 opacity-75 hover:opacity-100 focus:outline-none focus:ring-1 focus:ring-violet-400"
            >
              <img
                src="/one-line-white.svg"
                alt="Soneium"
                className="h-4 sm:h-[18px] w-auto object-contain pointer-events-none select-none"
                style={{ maxHeight: "20px" }}
              />
            </a>
          </div>
        </div>

        {/* A la derecha: Menú legal, ecosistema, correo oficial y botón de X (Twitter) */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 md:justify-end">
          {/* Enlaces del ecosistema */}
          <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm">
            {ecosystemLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition-colors duration-200 hover:text-cyan-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <span className="hidden h-4 w-px bg-white/10 sm:inline-block" aria-hidden="true" />

          {/* Enlaces legales */}
          <ul className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            {legalLinks.map((item) => (
              <li key={item.type}>
                <button
                  type="button"
                  onClick={() => setActiveModal(item.type)}
                  className="text-sm text-slate-400 transition-colors duration-200 hover:text-cyan-400 cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <span className="hidden h-4 w-px bg-white/10 sm:inline-block" aria-hidden="true" />

          {/* Acceso discreto a la Tesis Estratégica (EN / ES) */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-slate-400">
            <a
              href="/docs/blockmaker-strategic-thesis-en.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-cyan-400"
            >
              Strategic Thesis (EN)
            </a>
            <span className="text-slate-600 select-none" aria-hidden="true">
              ·
            </span>
            <a
              href="/docs/blockmaker-tesis-estrategica-es.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-cyan-400"
            >
              Tesis Estratégica (ES)
            </a>
          </div>

          <span className="hidden h-4 w-px bg-white/10 sm:inline-block" aria-hidden="true" />

          {/* Grupo de contacto oficial y redes */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            {/* Correo de contacto oficial */}
            <a
              href="mailto:blockmaker@cortantescreativos.com.ar"
              className="flex items-center gap-2 text-sm text-gray-400 transition-colors duration-200 hover:text-blue-500"
              title="Contacto oficial de BlockMaker"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span className="text-xs sm:text-sm">blockmaker@cortantescreativos.com.ar</span>
            </a>

            {/* Botón oficial de X (Twitter) */}
            <a
              href="https://x.com/BlockMaker3D"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BlockMaker on X (Twitter)"
              className="flex items-center text-gray-400 transition-colors duration-200 hover:text-blue-500"
            >
              <XTwitterIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Modal Legal dinámico para Términos, Privacidad y Disclaimer */}
      <LegalModal
        isOpen={Boolean(activeModal)}
        type={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </footer>
  );
}