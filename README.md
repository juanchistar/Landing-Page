# BlockMaker — Official Landing Page

Official marketing and ecosystem portal for **BlockMaker**, the decentralized 3D IP & digital manufacturing infrastructure built on **Soneium**. It presents the BlockMaker 3D marketplace, AniMaker, PayMaker, whitepaper documentation, and testnet contract overview.

**Live:** https://blockmaker.xyz

## Tech Stack

- **Framework:** React 19, Vite 8
- **Styling & Animation:** Tailwind CSS 4 (`@tailwindcss/vite`), Framer Motion, Lucide React
- **3D Rendering:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Internationalization:** `i18next`, `react-i18next`
- **Linting:** `oxlint`

## Project Structure

```text
.
├── src/               # React components, 3D hero/scroll scenes, i18n, and styles
├── preview-scroll/    # Standalone scroll-preview entry page
├── public/            # Static assets, logos, and whitepaper PDFs (EN/ES)
├── index.html         # Main HTML entry point
└── vite.config.js     # Vite build and multi-page configuration
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

- `VITE_DAPP_URL`

## Local Development

```bash
npm install
npm run dev
```

Additional scripts from `package.json`:

- `npm run build` — Production build via Vite
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run `oxlint`

## Official Links & Contact

- **Website:** https://blockmaker.xyz
- **DApp:** https://app.blockmaker.xyz
- **Contact:** blockmaker@cortantescreativos.com.ar
