import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Copy, Check, ExternalLink, ShieldCheck } from "lucide-react";

export const CONTRACT_ADDRESS = "0x3c612A46B26eD10B4e4C905a877d64fDDe17db7a";
export const EXPLORER_URL = `https://soneium-minato.blockscout.com/address/${CONTRACT_ADDRESS}`;

export default function TestnetContractCard() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
      const textArea = document.createElement("textarea");
      textArea.value = CONTRACT_ADDRESS;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-2xl rounded-2xl border border-white/10 bg-slate-950/70 p-4 sm:p-5 backdrop-blur-md text-left shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
            {t("testnet.networkBadge")}
          </span>
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[10px] font-medium text-violet-300">
            {t("testnet.mvpBadge")}
          </span>
        </div>

        <a
          href={EXPLORER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-300 transition-colors pointer-events-auto touch-manipulation"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-violet-400" />
          <span>{t("testnet.viewExplorer")}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            {t("testnet.contractLabel")} (ERC-1155)
          </p>
          <p className="mt-1 font-mono text-xs sm:text-sm text-slate-200 truncate select-all">
            {CONTRACT_ADDRESS}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-white/20 hover:bg-white/10 active:scale-95 transition-all pointer-events-auto touch-manipulation cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">{t("testnet.copied")}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-cyan-400" />
              <span>{t("testnet.copy")}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}