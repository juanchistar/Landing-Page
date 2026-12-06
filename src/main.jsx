import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n'
import App from './App.jsx'

const PreviewDotShaderPage = lazy(() => import('./PreviewDotShaderPage.jsx'))

const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
const isDotShaderPreview = pathname === '/preview-dot-shader'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isDotShaderPreview ? (
      <Suspense fallback={<div className="min-h-svh bg-[#05070c]" />}>
        <PreviewDotShaderPage />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
)
