import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'
import { GlitchContent } from './GlitchContent'

const actionVariants = {
  primary: 'surface-action surface-action--primary',
  secondary: 'surface-action',
}

interface LinkButtonProps extends PropsWithChildren {
  to: string
  variant?: 'primary' | 'secondary'
}

export function LinkButton({
  to,
  variant = 'primary',
  children,
}: LinkButtonProps) {
  return (
    <Link className={actionVariants[variant]} to={to}>
      <GlitchContent>{children}</GlitchContent>
    </Link>
  )
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
}

export function ActionButton({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ActionButtonProps) {
  return (
    <button
      className={`${actionVariants[variant]} ${className}`.trim()}
      type="button"
      {...props}
    >
      <GlitchContent>{children}</GlitchContent>
    </button>
  )
}
