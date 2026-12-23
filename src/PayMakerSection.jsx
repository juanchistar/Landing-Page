import { useMemo } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { CreditCard, Coins, Receipt, ArrowUpRight, LayoutDashboard, Wallet, ShieldCheck } from "lucide-react";

const PAYMAKER_URL = "https://pay.blockmaker.xyz";
const PAYMAKER_DASHBOARD_URL = "https://pay.blockmaker.xyz/dashboard";
const PAYMAKER_ROUTER_ADDRESS = "0xA15D8ddc2177f138557B5C287e94E0d99fBD992F";
const PAYMAKER_EXPLORER_URL = `https://soneium-minato.blockscout.com/address/${PAYMAKER_ROUTER_ADDRESS}`;

export default function PayMakerSection() {
  const { t } = useTranslation();

  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth < 768 ||
      (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches)
    );
  }, []);

  const cards = [
    {
      key: "network",
      icon: Coins,
      accent: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
      label: t("paymaker.highlights.network.label"),
      title: t("paymaker.highlights.network.title"),
      desc: t("paymaker.highlights.network.desc"),
    },
    {
      key: "split",
      icon: Wallet,
      accent: "text-violet-300 border-violet-500/30 bg-violet-500/10",
      label: t("paymaker.highlights.split.label"),
      title: t("paymaker.highlights.split.title"),
      desc: t("paymaker.highlights.split.desc"),
    },
    {
      key: "receipts",
      icon: Receipt,
      accent: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
      label: t("paymaker.highlights.receipts.label"),
      title: t("paymaker.highlights.receipts.title"),
      desc: t("paymaker.highlights.receipts.desc"),
    },
  ];

  return (
    <section
      id="paymaker"
      className="relative z-20 scroll-mt-28 border-t border-white/5 py-20 lg:py-24 overflow-x-clip"
    >
      {/* Glow ambiental cian/violeta */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -z-10 h-[480px] w-[760px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(6,182,212,0.14),rgba(139,92,246,0.08),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={isMobile ? false : { opacity: 0, y: 24 }}
          whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 p-8 sm:p-12 lg:p-14 shadow-2xl backdrop-blur-md"
        >
          {/* Línea superior con gradiente */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
          />

          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <CreditCard className="h-3.5 w-3.5 text-cyan-400 pointer-events-none" />
              <span>{t("paymaker.badge")}</span>
            </div>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.15] [text-wrap:balance]">
              {t("paymaker.titlePrefix")}{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent sm:whitespace-nowrap">
                {t("paymaker.titleHighlight")}
              </span>
            </h2>

            <p className="mt-5 mx-auto max-w-3xl text-base sm:text-lg leading-relaxed text-slate-300">
              {t("paymaker.subtitle")}
            </p>
          </div>

          {/* 3 Pilares clave de PayMaker */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.key}
                  className="rounded-2xl border border-white/10 bg-slate-950/70 p-6 transition-colors duration-200 hover:border-white/20"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${card.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-mono text-slate-300">
                      {card.label}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Contrato PayMakerRouter verificado en Soneium Minato Blockscout */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/70 px-5 py-3.5 text-xs">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 min-w-0">
              <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-400" />
              <span className="font-semibold uppercase tracking-wider text-slate-300">
                {t("paymaker.contractLabel")}:
              </span>
              <code className="font-mono text-cyan-300 break-all select-all">
                {PAYMAKER_ROUTER_ADDRESS}
              </code>
            </div>
            <a
              href={PAYMAKER_EXPLORER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-medium text-slate-300 hover:text-cyan-300 transition-colors pointer-events-auto touch-manipulation"
            >
              <span>{t("paymaker.viewExplorer")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Botones de acción hacia PayMaker y Dashboard */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={PAYMAKER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_30px_-8px_rgba(6,182,212,0.7)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] pointer-events-auto touch-manipulation cursor-pointer"
            >
              <CreditCard className="h-4 w-4 pointer-events-none" />
              <span>{t("paymaker.ctaPrimary")}</span>
              <ArrowUpRight className="h-4 w-4 pointer-events-none opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href={PAYMAKER_DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-white/10 pointer-events-auto touch-manipulation cursor-pointer"
            >
              <LayoutDashboard className="h-4 w-4 pointer-events-none text-cyan-400" />
              <span>{t("paymaker.ctaSecondary")}</span>
              <ArrowUpRight className="h-4 w-4 pointer-events-none opacity-70" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
