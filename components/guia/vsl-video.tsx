"use client"

import { useRef, useState } from "react"
import { track } from "@/lib/analytics"

// Autoplay só funciona mudo (regra dos navegadores); o botão reinicia com som.
export function VslVideo({ label, play, playAria }: { label: string; play: string; playAria: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [unmuted, setUnmuted] = useState(false)

  function unmute() {
    const v = ref.current
    if (!v) return
    v.muted = false
    v.currentTime = 0
    v.play().catch(() => {})
    setUnmuted(true)
    track("vsl_unmute", { page: "guia" })
  }

  return (
    <>
      <video
        ref={ref}
        src="/guia/vsl.mp4"
        poster="/guia/vsl-poster.jpg"
        autoPlay
        muted
        playsInline
        preload="metadata"
        controls={unmuted}
        aria-label={label}
      />
      {!unmuted && (
        <button type="button" className="vsl-btn" aria-label={playAria} onClick={unmute}>
          <span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
            {play}
          </span>
        </button>
      )}
    </>
  )
}
