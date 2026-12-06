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
    }, 3600);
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
          <span className="relative inline-flex items-baseline text-xl sm:text-2xl leading-none tracking-tight text-white">
            {/* "Block": siempre blanco #FFFFFF con barrido de luz sutil que da paso a "Maker" */}
            <span className="relative inline-block overflow-hidden align-baseline">
              <span className="relative z-10 inline-block whitespace-nowrap text-white">
                Block
              </span>

              {sweepKey > 0 && (
                <motion.span
                  key={`block-sweep-${sweepKey}`}
                  aria-hidden="true"
                  initial={{ backgroundPosition: "160% 0%", opacity: 0 }}
                  animate={{
                    backgroundPosition: ["160% 0%", "-60% 0%"],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 0.48,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute inset-0 z-20 inline-block select-none whitespace-nowrap bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(110deg, transparent 0%, transparent 32%, rgba(56,189,248,0.85) 45%, rgba(255,255,255,1) 50%, rgba(168,85,247,0.75) 55%, transparent 68%, transparent 100%)",
                    backgroundSize: "240% 100%",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Block
                </motion.span>
              )}
            </span>

            {/* "Maker": base blanca #FFFFFF + relleno progresivo del degradado + destello visible al final de la "r" */}
            <span className="relative inline-block align-baseline">
              <span className="relative inline-block overflow-hidden align-baseline">
                <span className="relative z-10 inline-block whitespace-nowrap text-white">
                  Maker
                </span>

                {sweepKey > 0 && (
                  <motion.span
                    key={`maker-fill-${sweepKey}`}
                    aria-hidden="true"
                    initial={{
                      clipPath: "inset(0 100% 0 0)",
                      opacity: 1,
                      filter: "drop-shadow(0 0 8px rgba(56,189,248,0.3)) brightness(1)",
                    }}
                    animate={{
                      clipPath: [
                        "inset(0 100% 0 0)",
                        "inset(0 0% 0 0)",
                        "inset(0 0% 0 0)",
                      ],
                      opacity: [1, 1, 0],
                      filter: [
                        "drop-shadow(0 0 8px rgba(56,189,248,0.3)) brightness(1)",
                        "drop-shadow(0 0 18px rgba(56,189,248,0.75)) brightness(1.25)",
                        "drop-shadow(0 0 4px rgba(56,189,248,0.1)) brightness(1)",
                      ],
                    }}
                    transition={{
                      clipPath: {
                        duration: 1.65,
                        delay: 0.28,
                        times: [0, 0.36, 1],
                        ease: [0.22, 1, 0.36, 1],
                      },
                      opacity: {
                        duration: 1.65,
                        delay: 0.28,
                        times: [0, 0.56, 1],
                        ease: "easeInOut",
                      },
                      filter: {
                        duration: 1.65,
                        delay: 0.28,
                        times: [0, 0.4, 1],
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
                    Maker
                  </motion.span>
                )}
              </span>

              {/* Destello estelar bien visible al terminar en la letra "r" */}
              {sweepKey > 0 && (
                <motion.span
                  key={`sparkle-${sweepKey}`}
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0, rotate: -15 }}
                  animate={{
                    opacity: [0, 1, 0.95, 0],
                    scale: [0, 1.35, 0.95, 0],
                    rotate: [-15, 25, 65, 90],
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.82,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute -right-4 -top-2 z-30 flex h-6 w-6 items-center justify-center select-none"
                >
                  <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.95)_0%,rgba(168,85,247,0.5)_50%,transparent_75%)] blur-[2px]" />
                  <svg
                    viewBox="0 0 24 24"
                    className="relative h-5 w-5 fill-white drop-shadow-[0_0_8px_rgba(56,189,248,1)]"
                  >
                    <path d="M12 0.5L14.8 9.2L23.5 12L14.8 14.8L12 23.5L9.2 14.8L0.5 12L9.2 9.2L12 0.5Z" />
                  </svg>
                </motion.span>
              )}
            </span>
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
