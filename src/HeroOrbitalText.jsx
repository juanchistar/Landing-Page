import { useTranslation } from "react-i18next";

export default function HeroOrbitalText() {
  const { t } = useTranslation();

  const phrase = t("hero.orbitalPhrase");
  // Repetimos el patrón 2 veces para completar armónicamente los 360 grados del anillo orbital
  const fullText = `${phrase} • ${phrase} • `;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none z-10 flex items-center justify-center overflow-visible"
    >
      <svg
        viewBox="0 0 500 500"
        className="w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] md:w-[520px] md:h-[520px] max-w-[92vw] max-h-[92vw] animate-[spin_55s_linear_infinite]"
        style={{ willChange: "transform" }}
      >
        <defs>
          {/* Trayectoria circular cerrada para el textPath */}
          <path
            id="orbitalCirclePath"
            d="M 250, 250 m -205, 0 a 205,205 0 1,1 410,0 a 205,205 0 1,1 -410,0"
          />
          {/* Gradiente continuo violeta -> fucsia -> cian para el texto orbital */}
          <linearGradient id="orbitalTextGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="50%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>

        {/* Guía orbital sutil punteada */}
        <circle
          cx="250"
          cy="250"
          r="205"
          fill="none"
          stroke="rgba(167, 139, 250, 0.16)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />

        {/* Texto orbital nítido y legible */}
        <text
          fill="url(#orbitalTextGrad)"
          className="font-mono text-[10.5px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase"
          style={{
            textShadow: "0 0 8px rgba(167, 139, 250, 0.45)",
          }}
        >
          <textPath href="#orbitalCirclePath" startOffset="0%">
            {fullText}
          </textPath>
        </text>
      </svg>
    </div>
  );
}