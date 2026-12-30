'use client'

import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'

type Illustration =
  | 'market' | 'vault' | 'credit' | 'portfolio' | 'news'
  | 'startup' | 'deal' | 'realty' | 'luxury'
  | 'investigation' | 'casino' | 'election' | 'encounter'
  | 'scores' | 'rooms' | 'guide' | 'settings' | 'pro' | 'login' | 'profile' | 'limit'

interface PanelProps {
  title: ReactNode
  className?: string
  art: Illustration
  children: ReactNode
  onClose?: () => void
}

function Panel({ title, className = '', art, children, onClose, headingId }: PanelProps & { headingId: string }) {
  return (
    <section className={`arcade-frame menu-panel ${className}`} data-art={art}>
      <header>
        <div className="menu-art" aria-hidden="true" />
        <h2 id={headingId}>{title}</h2>
        {onClose && (
          <button type="button" className="arcade-frame menu-close" aria-label="Close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 10 10" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
              <path d="M0 0h2v2h2v2h2V2h2V0h2v2H8v2H6v2h2v2h2v2H8V8H6V6H4v2H2v2H0V8h2V6h2V4H2V2H0z"/>
            </svg>
          </button>
        )}
      </header>
      <div className="menu-body">{children}</div>
    </section>
  )
}

export function ArcadePage(props: PanelProps) {
  const id = useId()
  return <main className="menu-page" aria-labelledby={id}><Panel {...props} headingId={id} /></main>
}

export function GameDialog({ className = '', ...props }: PanelProps) {
  return <ArcadeDialog {...props} className={`play-panel ${className}`} />
}

export function ArcadeDialog(props: PanelProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const unmountingRef = useRef(false)
  const id = useId()

  // Close before React detaches the dialog so the browser restores focus to its opener.
  useLayoutEffect(() => {
    const node = dialog.current!
    unmountingRef.current = false
    node.showModal()
    window.dispatchEvent(new Event('mh:dialog-open'))
    return () => {
      unmountingRef.current = true
      if (node.open) node.close()
    }
  }, [])

  return (
    <dialog
      className="menu-dialog"
      ref={dialog}
      aria-labelledby={id}
      onCancel={event => {
        event.preventDefault()
        props.onClose?.()
      }}
      onClose={event => {
        // Strict Mode can reopen the dialog before a queued close event arrives.
        if (unmountingRef.current || event.currentTarget.open) return
        if (props.onClose) {
          props.onClose()
        } else {
          // Keep mandatory dialogs open even after a double Escape in Chromium.
          event.currentTarget.showModal()
        }
      }}
      onClick={event => {
        if (event.target === event.currentTarget) props.onClose?.()
      }}
    >
      <Panel {...props} headingId={id} />
    </dialog>
  )
}
