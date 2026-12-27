import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ArrowLeft, FileText, ShieldCheck, ExternalLink } from "lucide-react";

export default function LegalPage({ type }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || "es";
  const isEs = currentLang.startsWith("es");

  const isPrivacy = type === "privacy";
  const Icon = isPrivacy ? ShieldCheck : FileText;

  const title = t(`legal.${type}.title`);
  const lastUpdated = t(`legal.${type}.lastUpdated`);
  const sections = t(`legal.${type}.sections`, { returnObjects: true }) || [];

  useEffect(() => {
    document.title = `${title} | BlockMaker`;
  }, [title]);

  return (
    <div className="min-h-svh bg-[#09090b] text-slate-100 antialiased selection:bg-violet-500/40 flex flex-col">
      {/* Topbar consistente con BlockMaker */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05070c]/85 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-5xl items-center justify-between gap-4 px-5 sm:px-6">
          <a
            href="/"
            className="flex shrink-0 items-center gap-3 font-bold tracking-tight text-white"
          >
            <img
              src="/logo.png"
              alt="BlockMaker"
              className="h-9 w-auto shrink-0 object-contain"
            />
            <span className="text-xl leading-none tracking-tight text-white">
              Block
              <span
                className="bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent"
                style={{ WebkitTextFillColor: "transparent" }}
              >
                Maker
              </span>
            </span>
          </a>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Selector ES / EN */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-semibold tracking-wider">
              <button
                type="button"
                onClick={() => i18n.changeLanguage("es")}
                className={`cursor-pointer transition-colors ${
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
                className={`cursor-pointer transition-colors ${
                  !isEs ? "text-white font-bold" : "text-gray-400 hover:text-white"
                }`}
                aria-label="Switch language to English"
              >
                EN
              </button>
            </div>

            <a
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{isEs ? "Volver al inicio" : "Back to Home"}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="relative flex-1 py-12 sm:py-16 px-4 sm:px-6 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-1/2 top-24 -z-10 h-[420px] w-[680px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(139,92,246,0.14),transparent)]"
        />

        <article className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-slate-900/90 shadow-2xl backdrop-blur-xl">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
          />

          <div className="border-b border-white/10 px-6 py-6 sm:px-8 sm:py-7">
            <div className="flex items-center gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  {t("legal.badge")}
                </span>
                <h1 className="mt-0.5 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {title}
                </h1>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 pt-4 border-t border-white/5">
              <span>{lastUpdated}</span>
              <span className="text-violet-400 font-mono">Soneium L2 Protocol</span>
            </div>
          </div>

          <div className="px-6 py-7 sm:px-8 sm:py-8 space-y-6 text-slate-300">
            {Array.isArray(sections) &&
              sections.map((sec, idx) => (
                <section key={idx} className="space-y-2">
                  <h2 className="text-base sm:text-lg font-semibold text-white tracking-wide">
                    {sec.heading}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                    {sec.content}
                  </p>
                </section>
              ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-slate-950/50 px-6 py-4 sm:px-8 text-xs sm:text-sm">
            <div className="flex items-center gap-4">
              <a
                href={isPrivacy ? "/terms" : "/privacy"}
                className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <span>
                  {isPrivacy ? t("footer.terms") : t("footer.privacy")}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <a
              href="/"
              className="text-slate-400 hover:text-white transition-colors"
            >
              www.blockmaker.xyz
            </a>
          </div>
        </article>
      </main>
    </div>
  );
}
