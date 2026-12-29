import { useEffect, type ReactNode } from 'react'
import { useLanguage } from '../../hooks/useLanguage'

interface MobileDrawerProps {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export function MobileDrawer({ open, onClose, children }: MobileDrawerProps) {
  const { t } = useLanguage()

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-40 flex lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t.layout.mobileDrawerLabel}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#181C1C]/35 backdrop-blur-[1px]"
      />
      <aside
        id="mobile-sidebar-drawer"
        className="relative z-10 flex h-full w-[min(320px,86vw)] flex-col overflow-y-auto overscroll-contain border-r border-[#BDC9C6] bg-[#F1F4F3] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pl-[max(1.25rem,env(safe-area-inset-left))] pt-[max(1.25rem,env(safe-area-inset-top))] shadow-xl"
      >
        {children}
      </aside>
    </div>
  )
}
