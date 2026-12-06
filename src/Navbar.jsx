import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import XTwitterIcon from "./XTwitterIcon";
import PayMakerLogo from "./PayMakerLogo";

const DAPP_URL = import.meta.env.VITE_DAPP_URL || "https://app.blockmaker.xyz";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSweepKey((prev) => prev + 1);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const currentLang = i18n.language || "es";

  const navLinks = [
    { label: t("nav.infrastructure"), href: "#infrastructure" },
    { label: t("nav.propuesta"), href: "#propuesta" },
    { label: t("nav.ecosistema"), href: "#ecosistema" },
    { label: t("nav.roadmap"), href: "#roadmap" },
    { label: t("nav.whitepaper"), href: "#whitepaper" },
    { label: t("nav.paymaker"), href: "https://pay.blockmaker.xyz", external: true, paymaker: true },
    { label: t("nav.animaker"), href: "https://play.blockmaker.xyz", external: true, animaker: true },
  ];

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 15;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pointer-events-auto transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-[#09090b]/95 backdrop-blur-md"
          : "border-b border-white/5 bg-[#09090b]/85 md:border-transparent md:bg-transparent"
      }`}
    >
      <nav className="relative z-50 mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 pointer-events-auto">
        {/* Logo de la marca */}
        <a
          href="#"
          className="relative z-50 flex shrink-0 items-center gap-3 font-bold tracking-tight text-white cursor-pointer pointer-events-auto touch-manipulation"
          onClick={() => setOpen(false)}
        >
          <img
            src="/logo.png"
            alt="BlockMaker Logo"
            className="h-10 sm:h-11 w-auto shrink-0 object-contain"
          />
          <span className="relative inline-block text-xl sm:text-2xl leading-none tracking-tight text-white">
            {/* Contenedor con overflow-hidden para el texto y el barrido */}
            <span className="relative inline-block overflow-hidden align-baseline">
              {/* Texto base en blanco puro #FFFFFF */}
              <span className="relative z-10 inline-block whitespace-nowrap text-white">
                BlockMaker
              </span>

              {/* Barrido con relleno progresivo del degradado (violeta -> celeste -> aqua) y desvanecimiento suave a blanco */}
              {sweepKey > 0 && (
                <motion.span
                  key={`fill-${sweepKey}`}
                  aria-hidden="true"
                  initial={{
                    clipPath: "inset(0 100% 0 0)",
                    opacity: 1,
                    filter: "drop-shadow(0 0 8px rgba(56,189,248,0.28)) brightness(1)",
                  }}
                  animate={{
                    clipPath: [
                      "inset(0 100% 0 0)",
                      "inset(0 0% 0 0)",
                      "inset(0 0% 0 0)",
                    ],
                    opacity: [1, 1, 0],
                    filter: [
                      "drop-shadow(0 0 8px rgba(56,189,248,0.28)) brightness(1)",
                      "drop-shadow(0 0 16px rgba(56,189,248,0.68)) brightness(1.22)",
                      "drop-shadow(0 0 4px rgba(56,189,248,0.12)) brightness(1)",
                    ],
                  }}
                  transition={{
                    clipPath: {
                      duration: 1.75,
                      times: [0, 0.39, 1],
                      ease: [0.22, 1, 0.36, 1],
                    },
                    opacity: {
                      duration: 1.75,
                      times: [0, 0.58, 1],
                      ease: "easeInOut",
                    },
                    filter: {
                      duration: 1.75,
                      times: [0, 0.42, 1],
                      ease: "easeInOut",
                    },
                  }}
                  className="pointer-events-none absolute inset-0 z-20 inline-block select-none whitespace-nowrap bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #a855f7 0%, #c084fc 30%, #38bdf8 68%, #2dd4bf 100%)",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  BlockMaker
                </motion.span>
              )}
            </span>

            {/* Destello estelar sutil al finalizar el barrido sobre la última letra */}
            {sweepKey > 0 && (
              <motion.span
                key={`sparkle-${sweepKey}`}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.15, 0],
                  rotate: [0, 35, 70],
                }}
                transition={{
                  duration: 0.42,
                  delay: 0.64,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute -right-2 -top-1.5 z-30 flex h-4 w-4 items-center justify-center select-none"
              >
                <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.85)_0%,rgba(168,85,247,0.35)_55%,transparent_75%)] blur-[1px]" />
                <svg viewBox="0 0 24 24" className="relative h-3.5 w-3.5 fill-white drop-shadow-[0_0_6px_rgba(56,189,248,0.95)]">
                  <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
                </svg>
              </motion.span>
            )}
          </span>
        </a>

        {/* Enlaces de navegación de escritorio */}
        <ul className="hidden items-center gap-3 lg:gap-4 xl:gap-6 md:flex whitespace-nowrap">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`group inline-flex items-center gap-1.5 text-[13px] lg:text-sm leading-none transition-colors pointer-events-auto touch-manipulation ${
                  l.external ? "font-medium text-cyan-300 hover:text-cyan-200" : "text-slate-300 hover:text-white"
                }`}
              >
                <span>{l.label}</span>
                {l.paymaker && <PayMakerLogo className="h-[17px] w-auto shrink-0" />}
                {l.animaker && (
                  <img
                    src="/animaker-logo.png"
                    alt="AniMaker"
                    className="animaker-logo-float h-[19px] w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.55)]"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Zona derecha: Selector de idioma, X y botón DApp en escritorio */}
        <div className="hidden shrink-0 whitespace-nowrap md:flex md:items-center md:gap-3.5 lg:gap-5">
          {/* Selector minimalista ES / EN */}
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider">
            <button
              type="button"
              onClick={() => i18n.changeLanguage("es")}
              className={`transition-colors duration-200 cursor-pointer pointer-events-auto touch-manipulation ${
                currentLang.startsWith("es")
                  ? "text-cyan-400 font-bold"
                  : "text-slate-400 hover:text-cyan-400"
              }`}
              aria-label="Cambiar idioma a Español"
            >
              ES
            </button>
            <span className="text-slate-600 select-none">/</span>
            <button
              type="button"
              onClick={() => i18n.changeLanguage("en")}
              className={`transition-colors duration-200 cursor-pointer pointer-events-auto touch-manipulation ${
                currentLang.startsWith("en")
                  ? "text-cyan-400 font-bold"
                  : "text-slate-400 hover:text-cyan-400"
              }`}
              aria-label="Switch language to English"
            >
              EN
            </button>
          </div>

          {/* Enlace oficial X (Twitter) */}
          <a
            href="https://x.com/BlockMaker3D"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="BlockMaker on X (Twitter)"
            className="text-gray-400 transition-colors duration-200 hover:text-cyan-400 pointer-events-auto touch-manipulation"
          >
            <XTwitterIcon className="h-4 w-4" />
          </a>

          <a
            href={DAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-violet-500/40 bg-violet-500/10 px-3.5 lg:px-4 py-2 text-xs lg:text-sm font-medium text-violet-200 transition hover:bg-violet-500/20 pointer-events-auto touch-manipulation"
          >
            {t("nav.launchDapp")}
          </a>
        </div>

        {/* Botón hamburguesa móvil con área táctil cómoda (44x44px) */}
        <button
          type="button"
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 hover:text-white md:hidden cursor-pointer pointer-events-auto touch-manipulation"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6 pointer-events-none" /> : <Menu className="h-6 w-6 pointer-events-none" />}
        </button>
      </nav>

      {/* Menú desplegable para móviles con fondo sólido oscuro */}
      {open && (
        <div className="relative z-50 flex max-h-[calc(100svh-4.5rem)] flex-col gap-4 overflow-y-auto border-t border-white/10 bg-[#09090b] px-6 pb-6 pt-4 md:hidden shadow-2xl pointer-events-auto">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={() => setOpen(false)}
              className={`group inline-flex items-center gap-1.5 py-1 text-base transition-colors pointer-events-auto touch-manipulation ${
                l.external ? "font-medium text-cyan-300 hover:text-cyan-200" : "text-slate-300 hover:text-white"
              }`}
            >
              <span className="leading-none">{l.label}</span>
              {l.paymaker && <PayMakerLogo className="h-[18px] w-auto shrink-0" />}
              {l.animaker && (
                <img
                  src="/animaker-logo.png"
                  alt="AniMaker"
                  className="animaker-logo-float h-5 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.55)]"
                />
              )}
            </a>
          ))}

          {/* Selector de idioma en móvil */}
          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <span className="text-xs text-slate-400">Idioma / Language</span>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <button
                type="button"
                onClick={() => i18n.changeLanguage("es")}
                className={`py-1.5 px-2.5 rounded cursor-pointer pointer-events-auto touch-manipulation ${
                  currentLang.startsWith("es") ? "bg-cyan-500/10 text-cyan-400 font-bold" : "text-slate-400"
                }`}
              >
                ES
              </button>
              <span className="text-slate-600">/</span>
              <button
                type="button"
                onClick={() => i18n.changeLanguage("en")}
                className={`py-1.5 px-2.5 rounded cursor-pointer pointer-events-auto touch-manipulation ${
                  currentLang.startsWith("en") ? "bg-cyan-500/10 text-cyan-400 font-bold" : "text-slate-400"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Enlace oficial X (Twitter) en móvil */}
          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <span className="text-xs text-slate-400">Social</span>
            <a
              href="https://x.com/BlockMaker3D"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BlockMaker on X (Twitter)"
              className="flex items-center gap-2 text-sm text-gray-400 transition-colors duration-200 hover:text-cyan-400 pointer-events-auto touch-manipulation"
            >
              <XTwitterIcon className="h-4 w-4" />
              <span>@BlockMaker3D</span>
            </a>
          </div>

          <a
            href={DAPP_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-xl bg-violet-600 px-4 py-3 text-center font-medium text-white shadow-lg transition hover:bg-violet-500 pointer-events-auto touch-manipulation"
          >
            {t("nav.launchDapp")}
          </a>
        </div>
      )}
    </header>
  );
}
