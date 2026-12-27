import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n'
import App from './App.jsx'

const PreviewDotShaderPage = lazy(() => import('./PreviewDotShaderPage.jsx'))
const LegalPage = lazy(() => import('./LegalPage.jsx'))

const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
const isDotShaderPreview = pathname === '/preview-dot-shader'
const legalType = pathname === '/privacy' ? 'privacy' : pathname === '/terms' ? 'terms' : null

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isDotShaderPreview ? (
      <Suspense fallback={<div className="min-h-svh bg-[#05070c]" />}>
        <PreviewDotShaderPage />
      </Suspense>
    ) : legalType ? (
      <Suspense fallback={<div className="min-h-svh bg-[#09090b]" />}>
        <LegalPage type={legalType} />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
)
