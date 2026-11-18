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

  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">
        {/* A la izquierda: Copyright */}
        <p className="text-sm text-slate-500 text-center md:text-left">
          {t("footer.copyright")}
        </p>

        {/* A la derecha: Menú legal, correo oficial y botón de X (Twitter) */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 md:justify-end">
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
