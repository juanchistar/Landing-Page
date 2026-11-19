import { useTranslation } from "react-i18next";
import { Rocket, ArrowUpRight } from "lucide-react";

const DAPP_URL = import.meta.env.VITE_DAPP_URL || "https://app.blockmaker.xyz";

export default function ClosingCta() {
  const { t } = useTranslation();

  return (
    <section className="relative z-20 border-t border-white/5 py-16 sm:py-20 overflow-x-clip bg-gradient-to-b from-[#09090b] to-slate-950">
      {/* Glow ambiental central */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -z-10 h-[300px] w-[500px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(139,92,246,0.18),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
          {t("closingCta.badge")}
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {t("closingCta.titlePrefix")}{" "}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            {t("closingCta.titleHighlight")}
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-base text-slate-400 sm:text-lg">
          {t("closingCta.subtitle")}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={DAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-8 py-3.5 font-semibold text-white shadow-[0_0_35px_-8px_rgba(139,92,246,0.6)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] pointer-events-auto touch-manipulation cursor-pointer"
          >
            <Rocket className="h-5 w-5 pointer-events-none" />
            <span className="pointer-events-none">{t("closingCta.primaryButton")}</span>
            <ArrowUpRight className="h-4 w-4 pointer-events-none opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}