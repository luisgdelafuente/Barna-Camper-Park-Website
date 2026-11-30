import React from 'react'
import {
  Bike,
  Cctv,
  Droplets,
  Fence,
  GlassWater,
  Handshake,
  Landmark,
  Lightbulb,
  PawPrint,
  PlugZap,
  QrCode,
  Recycle,
  Route,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  TrainFront,
  Trees,
  Wifi,
  type LucideIcon,
} from 'lucide-react'

/** Maps the icon keys used in brand.ts to drawn icons. */
const ICONS: Record<string, LucideIcon> = {
  cctv: Cctv,
  qr: QrCode,
  disposal: Droplets,
  water: GlassWater,
  plug: PlugZap,
  paw: PawPrint,
  wifi: Wifi,
  lamp: Lightbulb,
  fence: Fence,
  recycle: Recycle,
  road: Route,
  metro: TrainFront,
  landmark: Landmark,
  bike: Bike,
  cart: ShoppingCart,
  tree: Trees,
  shield: ShieldCheck,
  sparkles: Sparkles,
  handshake: Handshake,
}

export function Icon({ name, className = 'h-6 w-6' }: { name: string; className?: string }) {
  const Cmp = ICONS[name] ?? ShieldCheck
  return <Cmp aria-hidden="true" className={className} strokeWidth={2} />
}
