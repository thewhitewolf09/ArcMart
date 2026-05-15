import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'dark' | 'light' | 'muted'

interface BadgeProps {
  children: ReactNode
  variant?: Variant
  className?: string
}

const variantClasses: Record<Variant, string> = {
  dark: 'bg-navy-light/60 text-brand-muted border border-navy-light',
  light: 'bg-light-border/40 text-brand-slate border border-light-border',
  muted: 'bg-transparent text-brand-muted border border-navy-light/60',
}

export default function Badge({ children, variant = 'dark', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full',
        'text-xs font-semibold tracking-[0.12em] uppercase',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
