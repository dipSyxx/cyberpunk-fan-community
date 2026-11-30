import { useEffect, useRef, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { GlitchContent } from '../Button/GlitchContent'

interface MobileMenuProps {
  accountControls: ReactNode
  onClose: () => void
}

const navigationItems = [
  { to: '/', label: 'My Night City', end: true },
  { to: '/characters', label: 'Characters', end: false },
  { to: '/night-city', label: 'Night City', end: false },
  { to: '/community', label: 'Community', end: false },
]

export function MobileMenu({ accountControls, onClose }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const previousFocus = document.activeElement
    const originalOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      dialog.close()
      document.body.style.overflow = originalOverflow
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [])

  return (
    <dialog
      aria-labelledby="mobile-navigation-title"
      className="mobile-menu"
      id="mobile-navigation"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      ref={dialogRef}
    >
      <div aria-hidden="true" className="mobile-menu__glitch">
        <div className="cybr-btn__glitch mobile-menu__glitch-layer">
          <div className="mobile-menu__topline">
            <h2>Navigation</h2>
            <span className="surface-action">Close</span>
          </div>
          <div className="mobile-menu__nav">
            {navigationItems.map((item) => {
              const isActive = item.end
                ? pathname === item.to
                : pathname.startsWith(item.to)

              return (
                <div
                  className="surface-action mobile-menu__link"
                  aria-current={isActive ? 'page' : undefined}
                  key={item.to}
                >
                  <strong>{item.label}</strong>
                  <span className="mobile-menu__link-arrow">→</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <div className="mobile-menu__topline">
        <h2 id="mobile-navigation-title">Navigation</h2>
        <button
          aria-label="Close navigation menu"
          className="surface-action"
          onClick={onClose}
          type="button"
        >
          <GlitchContent>Close</GlitchContent>
        </button>
      </div>
      <nav aria-label="Mobile navigation" className="mobile-menu__nav">
        {navigationItems.map((item) => (
          <NavLink
            className="surface-action mobile-menu__link"
            end={item.end}
            key={item.to}
            onClick={onClose}
            to={item.to}
          >
            <GlitchContent>
              <strong>{item.label}</strong>
              <span className="mobile-menu__link-arrow" aria-hidden="true">→</span>
            </GlitchContent>
          </NavLink>
        ))}
        {accountControls}
      </nav>
    </dialog>
  )
}
