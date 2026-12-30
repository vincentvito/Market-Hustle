'use client'

import { useEffect, useRef, type ReactNode } from 'react'

export function TopLayerHost({ children }: { children: ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = hostRef.current as (HTMLDivElement & { showPopover?: () => void; hidePopover?: () => void }) | null
    if (!node || typeof node.showPopover !== 'function') return

    const promote = () => {
      try {
        if (node.matches(':popover-open')) node.hidePopover?.()
      } catch { /* ignore */ }
      try {
        node.showPopover?.()
      } catch { /* ignore */ }
    }

    promote()
    window.addEventListener('mh:dialog-open', promote)
    return () => {
      window.removeEventListener('mh:dialog-open', promote)
      try {
        if (node.matches(':popover-open')) node.hidePopover?.()
      } catch { /* ignore */ }
    }
  }, [])

  return (
    <div
      ref={hostRef}
      {...({ popover: 'manual' } as Record<string, string>)}
      className="mh-toasts-layer"
    >
      {children}
    </div>
  )
}
