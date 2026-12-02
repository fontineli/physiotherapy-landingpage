"use client"

import { useEffect } from "react"
import { track } from "@/lib/analytics"
import { GUIA_PRODUCT } from "@/lib/guia"

/** Fires view_content on the guia page load (GTM routes to Meta + TikTok) */
export function PixelViewContent() {
  useEffect(() => {
    track("view_content", {
      content_name: GUIA_PRODUCT.name,
      content_category: "guia_digital",
      content_type: "product",
      value: GUIA_PRODUCT.value,
      currency: "BRL",
    })
  }, [])

  return null
}
