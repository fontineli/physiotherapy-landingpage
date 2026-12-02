"use client"

import { HOTMART_URL } from "@/lib/config"
import { track } from "@/lib/analytics"
import { GUIA_PRODUCT } from "@/lib/guia"

export function BuyLink({ label }: { label: string }) {
  return (
    <a
      className="cta split"
      href={HOTMART_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("buy_click", { content_name: GUIA_PRODUCT.name, value: GUIA_PRODUCT.value, currency: "BRL" })}
    >
      {label} <span aria-hidden="true">→</span>
    </a>
  )
}
