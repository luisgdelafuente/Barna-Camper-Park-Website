/**
 * Production entry for Netlify.
 *
 * The Magic Patterns export (root index.html, vite.config.ts, src/*.frame,
 * src/*.prototype) is left untouched so design syncs keep working. This file
 * mounts the same pages with a real BrowserRouter, so every page gets its own
 * URL (/tarifas, /reservar, …) and the booking form POSTs to /api/contact.
 */
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import './app.css'

import { paths } from '../src/shared/brand'
import { ScrollToTop } from '../src/shared/site/BrandProviders'

import Home from '../src/cfiBYLcCvsdstJW2G8oGYf.frame'
import Instalaciones from '../src/cd3VazSFHVEhWufFndce7o.frame'
import Tarifas from '../src/cnwLbMUPUhAf9PwC4B2V4a.frame'
import Ubicacion from '../src/s6B1ajRQBFSu88kqVwAFtn.frame'
import FAQ from '../src/s82FvbUiZ3JzjqHF6TZ753.frame'
import SobreNosotros from '../src/t8Jb2iVAJu52Fsv8zkogDi.frame'
import Reservar from '../src/g7Pq1ouWFiXm5Sp4jEunX7.frame'
import AvisoLegal from '../src/2Km4iUtoLLvGGCyMdyfaX1.frame'
import Privacidad from '../src/qgKunBY22SzCFDVC3UhpwK.frame'
import Cookies from '../src/vKLHC2tUm4rFMGB8W4wctq.frame'

const pages: { path: string; element: React.ReactNode }[] = [
  { path: paths.home, element: <Home cookieBar /> },
  { path: paths.instalaciones, element: <Instalaciones /> },
  { path: paths.tarifas, element: <Tarifas /> },
  { path: paths.ubicacion, element: <Ubicacion /> },
  { path: paths.faq, element: <FAQ /> },
  { path: paths.sobreNosotros, element: <SobreNosotros /> },
  // Real submissions in production (the canvas default only simulates).
  { path: paths.reservar, element: <Reservar step={1} status="idle" envio="api-real" /> },
  { path: paths.avisoLegal, element: <AvisoLegal /> },
  { path: paths.privacidad, element: <Privacidad /> },
  { path: paths.cookies, element: <Cookies /> },
]

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {pages.map((p) => (
          <Route key={p.path} path={p.path} element={p.element} />
        ))}
        <Route path="*" element={<Home cookieBar />} />
      </Routes>
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
