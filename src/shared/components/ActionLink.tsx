import React from 'react'
import { Link } from 'react-router-dom'

type Variant = 'amber' | 'navy' | 'green' | 'outline' | 'white'
type Size = 'md' | 'lg'

type Props = {
  to?: string
  href?: string
  variant?: Variant
  size?: Size
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

/**
 * The site's buttons-as-links. Internal routes use `to`; external
 * (maps, wa.me, tel:) use `href` and open in a new tab when http(s).
 */
export function ActionLink({ to, href, variant = 'amber', size = 'md', className = '', children, onClick }: Props) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${variant === 'amber' ? 'focus-on-amber' : ''} ${className}`
  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {children}
      </Link>
    )
  }
  const external = href?.startsWith('http')
  return (
    <a href={href} className={cls} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.98]'

const sizes: Record<Size, string> = {
  md: 'min-h-12 px-5 text-base',
  lg: 'min-h-14 px-6 text-lg',
}

const variants: Record<Variant, string> = {
  amber: 'bg-amber text-navy hover:bg-amber-hover',
  navy: 'bg-navy text-white hover:bg-navy-hover',
  green: 'bg-green text-white hover:bg-navy',
  outline: 'border-2 border-navy bg-surface text-navy hover:bg-navy hover:text-white',
  white: 'bg-white text-navy hover:bg-amber-soft',
}
