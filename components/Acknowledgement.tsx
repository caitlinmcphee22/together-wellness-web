'use client'

import { useEffect, useRef, useState } from 'react'

// "Acknowledgement" in the footer opens the full Acknowledgement of Country over the whole page.
// Click or tap anywhere (or press Escape) to close.
export function Acknowledgement({ text }: { text: string }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const overlay = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    overlay.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Tab') {
        e.preventDefault()
        if (e.key === 'Escape') close()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  function close() {
    setOpen(false)
    window.setTimeout(() => trigger.current?.focus({ preventScroll: true }), 0)
  }

  if (!text) return null

  return (
    <>
      <button ref={trigger} type="button" className="tw-ack-link" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        Acknowledgement
      </button>
      <div
        ref={overlay}
        className={`tw-ack-overlay${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Acknowledgement of Country"
        aria-hidden={!open}
        tabIndex={-1}
        onClick={close}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            close()
          }
        }}
      >
        <p className="tw-ack-text">
          {text.split(/(?<=\.)\s+/).map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <span className="sr-only">Press Escape or select anywhere to close.</span>
      </div>
    </>
  )
}
