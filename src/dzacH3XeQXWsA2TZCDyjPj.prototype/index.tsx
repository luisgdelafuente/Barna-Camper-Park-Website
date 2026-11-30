import React from 'react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

import { paths } from '../shared/brand'
import { ScrollToTop } from '../shared/site/BrandProviders'

import Home from '../cfiBYLcCvsdstJW2G8oGYf.frame'
import Instalaciones from '../cd3VazSFHVEhWufFndce7o.frame'
import Tarifas from '../cnwLbMUPUhAf9PwC4B2V4a.frame'
import Ubicacion from '../s6B1ajRQBFSu88kqVwAFtn.frame'
import FAQ from '../s82FvbUiZ3JzjqHF6TZ753.frame'
import SobreNosotros from '../t8Jb2iVAJu52Fsv8zkogDi.frame'
import Reservar from '../g7Pq1ouWFiXm5Sp4jEunX7.frame'
import AvisoLegal from '../2Km4iUtoLLvGGCyMdyfaX1.frame'
import Privacidad from '../qgKunBY22SzCFDVC3UhpwK.frame'
import Cookies from '../vKLHC2tUm4rFMGB8W4wctq.frame'

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const args = {
  envio: 'simular-exito',
  cookieBar: true,
}

export const argTypes = {
  envio: { control: 'radio', options: ['simular-exito', 'simular-error', 'api-real'] },
  cookieBar: { control: 'boolean' },
}

export const folders = [
  { id: 'paginas', name: 'Páginas', frames: ['cfiBYLcCvsdstJW2G8oGYf', 'cd3VazSFHVEhWufFndce7o', 'cnwLbMUPUhAf9PwC4B2V4a', 's6B1ajRQBFSu88kqVwAFtn', 's82FvbUiZ3JzjqHF6TZ753', 't8Jb2iVAJu52Fsv8zkogDi'] },
  { id: 'reserva', name: 'Reserva', frames: ['g7Pq1ouWFiXm5Sp4jEunX7'] },
  { id: 'legal', name: 'Legal', frames: ['2Km4iUtoLLvGGCyMdyfaX1', 'qgKunBY22SzCFDVC3UhpwK', 'vKLHC2tUm4rFMGB8W4wctq'] },
]

type Props = Partial<typeof args> & { start?: string }

/**
 * App routes, declared centrally. MemoryRouter keeps the canvas preview
 * self-contained; swap for BrowserRouter when deploying (Netlify _redirects
 * "/*  /index.html  200" handles deep links).
 */
export default function BarnaCamperPark(props: Props) {
  const { envio, cookieBar, start } = { ...args, ...props }
  const startPath = ROUTES.find((r) => r.frame === start)?.path ?? paths.home

  const pages: Record<string, React.ReactNode> = {
    home: <Home cookieBar={cookieBar} />,
    instalaciones: <Instalaciones />,
    tarifas: <Tarifas />,
    ubicacion: <Ubicacion />,
    faq: <FAQ />,
    sobreNosotros: <SobreNosotros />,
    reservar: <Reservar step={1} status="idle" envio={envio} />,
    avisoLegal: <AvisoLegal />,
    privacidad: <Privacidad />,
    cookies: <Cookies />,
  }

  return (
    <MemoryRouter initialEntries={[startPath]}>
      <ScrollToTop />
      <Routes>
        {ROUTES.map((r) => (
          <Route key={r.key} path={r.path} element={pages[r.key]} />
        ))}
        <Route path="*" element={pages.home} />
      </Routes>
    </MemoryRouter>
  )
}

const ROUTES: { key: keyof typeof paths; path: string; frame: string }[] = [
  { key: 'home', path: paths.home, frame: 'cfiBYLcCvsdstJW2G8oGYf' },
  { key: 'instalaciones', path: paths.instalaciones, frame: 'cd3VazSFHVEhWufFndce7o' },
  { key: 'tarifas', path: paths.tarifas, frame: 'cnwLbMUPUhAf9PwC4B2V4a' },
  { key: 'ubicacion', path: paths.ubicacion, frame: 's6B1ajRQBFSu88kqVwAFtn' },
  { key: 'faq', path: paths.faq, frame: 's82FvbUiZ3JzjqHF6TZ753' },
  { key: 'sobreNosotros', path: paths.sobreNosotros, frame: 't8Jb2iVAJu52Fsv8zkogDi' },
  { key: 'reservar', path: paths.reservar, frame: 'g7Pq1ouWFiXm5Sp4jEunX7' },
  { key: 'avisoLegal', path: paths.avisoLegal, frame: '2Km4iUtoLLvGGCyMdyfaX1' },
  { key: 'privacidad', path: paths.privacidad, frame: 'qgKunBY22SzCFDVC3UhpwK' },
  { key: 'cookies', path: paths.cookies, frame: 'vKLHC2tUm4rFMGB8W4wctq' },
]
