"use client"

import { Phone } from "lucide-react"

export function EmergencyButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href="tel:112"
        className="flex items-center gap-2 rounded-full bg-destructive px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95"
        aria-label="Call emergency vet services"
      >
        <Phone className="h-4 w-4" />
        <span className="hidden sm:inline">Pet Emergency</span>
        <span className="sm:hidden">Vet</span>
      </a>
    </div>
  )
}
