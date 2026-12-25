import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { toHash } from '../hooks/useHashRoute'

export function HashLink({
  to,
  children,
  className,
  ...rest
}: {
  to: string
  children: ReactNode
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return (
    <a href={toHash(to)} className={className} {...rest}>
      {children}
    </a>
  )
}
