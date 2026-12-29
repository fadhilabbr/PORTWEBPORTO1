import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { CheckIcon, CloseIcon } from '../components/Icons'
import { useLanguage } from '../hooks/useLanguage'
import { ToastContext, type ToastItem, type ToastVariant } from './toastContext'

const DEFAULT_DURATION: Record<ToastVariant, number> = {
  success: 3500,
  info: 3500,
  error: 5000,
}

const VARIANT_STYLES: Record<ToastVariant, string> = {
  success: 'border-[#005C55]/40 bg-[#F1FAF7] text-[#004A44]',
  error: 'border-[#8B2635]/35 bg-[#FDF2F2] text-[#7A1E2C]',
  info: 'border-[#BDC9C6] bg-white text-[#181C1C]',
}

interface ToastProviderProps {
  children: ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  const { t } = useLanguage()
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const nextIdRef = useRef(1)
  const timersRef = useRef<Map<number, number>>(new Map())

  const dismiss = useCallback((id: number) => {
    const timer = timersRef.current.get(id)
    if (timer !== undefined) {
      window.clearTimeout(timer)
      timersRef.current.delete(id)
    }
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const show = useCallback(
    (variant: ToastVariant, message: string, durationMs?: number) => {
      const id = nextIdRef.current++
      const timeout = durationMs ?? DEFAULT_DURATION[variant]

      setToasts((prev) => [...prev.slice(-2), { id, variant, message }])

      const timer = window.setTimeout(() => {
        timersRef.current.delete(id)
        setToasts((prev) => prev.filter((item) => item.id !== id))
      }, timeout)
      timersRef.current.set(id, timer)
    },
    [],
  )

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      timers.clear()
    }
  }, [])

  const value = useMemo(
    () => ({
      show,
      success: (message: string, durationMs?: number) =>
        show('success', message, durationMs),
      error: (message: string, durationMs?: number) =>
        show('error', message, durationMs),
      info: (message: string, durationMs?: number) =>
        show('info', message, durationMs),
      dismiss,
    }),
    [show, dismiss],
  )

  return (
    <ToastContext.Provider value={value}>
      {children}

      {toasts.length > 0 && (
        <div
          aria-label={t.toast.regionLabel}
          className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2"
        >
          {toasts.map((item) => (
            <div
              key={item.id}
              role={item.variant === 'error' ? 'alert' : 'status'}
              aria-live={item.variant === 'error' ? 'assertive' : 'polite'}
              className={`pointer-events-auto flex items-start justify-between gap-3 rounded-[10px] border px-3.5 py-3 shadow-md transition-all duration-200 ease-out ${VARIANT_STYLES[item.variant]}`}
            >
              <div className="flex min-w-0 items-start gap-2.5">
                {item.variant === 'success' && (
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-[#005C55]" />
                )}
                {item.variant === 'error' && (
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-current font-mono text-[10px] font-bold leading-none"
                  >
                    !
                  </span>
                )}
                {item.variant === 'info' && (
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-[#005C55] font-mono text-[10px] font-bold leading-none text-[#005C55]"
                  >
                    i
                  </span>
                )}
                <p className="font-mono text-[12px] leading-[18px]">{item.message}</p>
              </div>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label={t.toast.closeLabel}
                className="inline-flex size-6 shrink-0 items-center justify-center rounded-[4px] opacity-70 transition-opacity hover:opacity-100"
              >
                <CloseIcon className="size-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  )
}
