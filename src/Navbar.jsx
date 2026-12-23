import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import XTwitterIcon from "./XTwitterIcon";
import PayMakerLogo from "./PayMakerLogo";
import { DAPP_URL } from "./urls";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [ecoOpen, setEcoOpen] = useState(false);
  const [mobileEcoOpen, setMobileEcoOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLang = i18n.language || "es";
  const isEs = currentLang.startsWith("es");

  const ecosystemItems = [
    {
      key: "animaker",
      label: t("nav.animaker"),
      href: "https://play.blockmaker.xyz",
      badge: "Preview",
      description: isEs ? "UGC y Personajes 3D" : "3D UGC & Characters",
      icon: (
        <img
          src="/animaker-logo.png"
          alt="AniMaker"
          className="h-6 w-6 shrink-0 object-contain"
        />
      ),
    },
    {
      key: "paymaker",
      label: t("nav.paymaker"),
      href: "https://pay.blockmaker.xyz",
      badge: null,
      description: isEs ? "Liquidación no custodial" : "Non-custodial settlement",
      icon: <PayMakerLogo className="h-5 w-auto shrink-0" />,
    },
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

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setEcoOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setEcoOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full pointer-events-auto transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-[#05070c]/80 backdrop-blur-md"
          : "border-b border-white/5 bg-transparent"
      }`}
    >
      <nav className="relative z-50 mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 pointer-events-auto">
        {/* Logo limpio a la izquierda (sin badges ni textos adicionales) */}
        <a
          href="#"
          className="relative z-50 flex shrink-0 items-center gap-3 font-bold tracking-tight text-white cursor-pointer pointer-events-auto touch-manipulation"
          onClick={() => setOpen(false)}
        >
          <img
            src="/logo.png"
            alt="BlockMaker"
            className="h-9 sm:h-10 w-auto shrink-0 object-contain"
          />
          <span className="text-xl sm:text-2xl leading-none tracking-tight text-white">
            Block
            <span
              className="bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent"
              style={{ WebkitTextFillColor: "transparent" }}
            >
              Maker
            </span>
          </span>
        </a>

        {/* Navegación central en escritorio */}
        <ul className="hidden items-center gap-6 lg:gap-8 md:flex whitespace-nowrap">
          <li>
            <a
              href="#infrastructure"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors pointer-events-auto touch-manipulation"
            >
              {t("nav.infrastructure")}
            </a>
          </li>

          <li>
            <a
              href="#propuesta"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors pointer-events-auto touch-manipulation"
            >
              {t("nav.propuesta")}
            </a>
          </li>

          {/* Dropdown interactivo "Ecosystem" */}
          <li
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setEcoOpen(true)}
            onMouseLeave={() => setEcoOpen(false)}
          >
            <button
              type="button"
              onClick={() => setEcoOpen((prev) => !prev)}
              aria-expanded={ecoOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer pointer-events-auto touch-manipulation ${
                ecoOpen ? "text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              <span>{t("nav.ecosistema")}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  ecoOpen ? "rotate-180 text-cyan-400" : "opacity-75"
                }`}
              />
            </button>

            {ecoOpen && (
              <div
                role="menu"
                className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3"
              >
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#090d16]/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
                  {ecosystemItems.map((item) => (
                    <a
                      key={item.key}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={() => setEcoOpen(false)}
                      className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.06]"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                        {item.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                              {item.label}
                            </span>
                            {item.badge && (
                              <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cyan-300">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-gray-500 group-hover:text-cyan-300 transition-colors" />
                        </div>
                        <p className="mt-0.5 text-xs text-gray-400">
                          {item.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </li>

          <li>
            <a
              href="#roadmap"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors pointer-events-auto touch-manipulation"
            >
              {t("nav.roadmap")}
            </a>
          </li>

          <li>
            <a
              href="#whitepaper"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors pointer-events-auto touch-manipulation"
            >
              {t("nav.whitepaper")}
            </a>
          </li>
        </ul>

        {/* Bloque derecho: ES / EN pill, X y botón Launch DApp */}
        <div className="hidden shrink-0 whitespace-nowrap md:flex md:items-center md:gap-4">
          {/* Selector ES / EN en pill micro-capsule */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-2.5 py-1 text-xs font-semibold tracking-wider transition-colors">
            <button
              type="button"
              onClick={() => i18n.changeLanguage("es")}
              className={`transition-colors duration-200 cursor-pointer pointer-events-auto touch-manipulation ${
                isEs ? "text-white font-bold" : "text-gray-400 hover:text-white"
              }`}
              aria-label="Cambiar idioma a Español"
            >
              ES
            </button>
            <span className="text-white/20 select-none">/</span>
            <button
              type="button"
              onClick={() => i18n.changeLanguage("en")}
              className={`transition-colors duration-200 cursor-pointer pointer-events-auto touch-manipulation ${
                !isEs ? "text-white font-bold" : "text-gray-400 hover:text-white"
              }`}
              aria-label="Switch language to English"
            >
              EN
            </button>
          </div>

          {/* Ícono minimalista de X (Twitter) */}
          <a
            href="https://x.com/BlockMaker3D"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="BlockMaker on X (Twitter)"
            className="text-gray-400 transition-colors duration-200 hover:text-white pointer-events-auto touch-manipulation"
          >
            <XTwitterIcon className="h-4 w-4" />
          </a>

          {/* Botón Launch DApp con gradiente moderno */}
          <a
            href={DAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 hover:brightness-110 shadow-lg shadow-violet-500/10 rounded-full px-5 py-2 text-sm font-semibold text-white transition-all pointer-events-auto touch-manipulation"
          >
            {t("nav.launchDapp")}
          </a>
        </div>

        {/* Botón hamburguesa móvil */}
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

      {/* Menú desplegable móvil */}
      {open && (
        <div className="relative z-50 flex max-h-[calc(100svh-4.5rem)] flex-col gap-3 overflow-y-auto border-t border-white/10 bg-[#05070c]/95 px-6 pb-6 pt-4 md:hidden backdrop-blur-xl shadow-2xl pointer-events-auto">
          <a
            href="#infrastructure"
            onClick={() => setOpen(false)}
            className="py-1.5 text-base font-medium text-gray-300 transition-colors hover:text-white pointer-events-auto touch-manipulation"
          >
            {t("nav.infrastructure")}
          </a>

          <a
            href="#propuesta"
            onClick={() => setOpen(false)}
            className="py-1.5 text-base font-medium text-gray-300 transition-colors hover:text-white pointer-events-auto touch-manipulation"
          >
            {t("nav.propuesta")}
          </a>

          {/* Grupo desplegable "Ecosystem" en móvil */}
          <div className="border-y border-white/5 py-2">
            <button
              type="button"
              onClick={() => setMobileEcoOpen((prev) => !prev)}
              aria-expanded={mobileEcoOpen}
              className="flex w-full items-center justify-between py-1 text-base font-medium text-gray-300 transition-colors hover:text-white cursor-pointer pointer-events-auto touch-manipulation"
            >
              <span>{t("nav.ecosistema")}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  mobileEcoOpen ? "rotate-180 text-cyan-400" : "opacity-75"
                }`}
              />
            </button>

            {mobileEcoOpen && (
              <div className="mt-2 flex flex-col gap-2 pl-1">
                {ecosystemItems.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2.5 transition-colors hover:bg-white/[0.06] pointer-events-auto touch-manipulation"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                      {item.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">
                            {item.label}
                          </span>
                          {item.badge && (
                            <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cyan-300">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-gray-500" />
                      </div>
                      <p className="mt-0.5 text-xs text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#roadmap"
            onClick={() => setOpen(false)}
            className="py-1.5 text-base font-medium text-gray-300 transition-colors hover:text-white pointer-events-auto touch-manipulation"
          >
            {t("nav.roadmap")}
          </a>

          <a
            href="#whitepaper"
            onClick={() => setOpen(false)}
            className="py-1.5 text-base font-medium text-gray-300 transition-colors hover:text-white pointer-events-auto touch-manipulation"
          >
            {t("nav.whitepaper")}
          </a>

          {/* Selector de idioma en móvil */}
          <div className="mt-1 flex items-center justify-between border-t border-white/10 pt-3">
            <span className="text-xs text-gray-400">Idioma / Language</span>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => i18n.changeLanguage("es")}
                className={`cursor-pointer pointer-events-auto touch-manipulation ${
                  isEs ? "text-white font-bold" : "text-gray-400"
                }`}
              >
                ES
              </button>
              <span className="text-white/20">/</span>
              <button
                type="button"
                onClick={() => i18n.changeLanguage("en")}
                className={`cursor-pointer pointer-events-auto touch-manipulation ${
                  !isEs ? "text-white font-bold" : "text-gray-400"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Enlace oficial X (Twitter) en móvil */}
          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <span className="text-xs text-gray-400">Social</span>
            <a
              href="https://x.com/BlockMaker3D"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BlockMaker on X (Twitter)"
              className="flex items-center gap-2 text-sm text-gray-400 transition-colors duration-200 hover:text-white pointer-events-auto touch-manipulation"
            >
              <XTwitterIcon className="h-4 w-4" />
              <span>@BlockMaker3D</span>
            </a>
          </div>

          <a
            href={DAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 hover:brightness-110 shadow-lg shadow-violet-500/10 rounded-full px-5 py-3 text-center text-sm font-semibold text-white transition-all pointer-events-auto touch-manipulation"
          >
            {t("nav.launchDapp")}
          </a>
        </div>
      )}
    </header>
  );
}
