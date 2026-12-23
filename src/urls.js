export const DAPP_URL = (import.meta.env.VITE_DAPP_URL || "https://app.blockmaker.xyz").replace(
  "://www.",
  "://"
);
