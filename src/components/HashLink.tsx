import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { toHash } from '../hooks/useHashRoute'
import type { AppRoute } from '../data/content'

export function HashLink({
  to,
  children,
  className,
  ...rest
}: {
  to: AppRoute
  children: ReactNode
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return (
    <a href={toHash(to)} className={className} {...rest}>
      {children}
    </a>
  )
}
