"use client"

import Link from "next/link"
import { PawPrint, Shield, Activity, ArrowDown, Heart } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary px-4 pb-16 pt-16 text-primary-foreground md:pb-24 md:pt-24">
      {/* Subtle background circles */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div className="absolute left-[15%] top-[20%] h-72 w-72 rounded-full border-2 border-primary-foreground" />
        <div className="absolute bottom-[15%] right-[20%] h-52 w-52 rounded-full border-2 border-primary-foreground" />
        <div className="absolute right-[35%] top-[55%] h-36 w-36 rounded-full border-2 border-primary-foreground" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-medium text-primary-foreground/90">
          <PawPrint className="h-3.5 w-3.5" />
          AI-Powered Pet Health Assistant
        </div>

        <h1
          className="mb-4 text-balance text-4xl font-bold tracking-tight md:text-6xl"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Your Pet&apos;s Health, Our Priority
        </h1>
        <p className="mx-auto mb-8 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/75 md:text-lg">
          Describe your pet&apos;s symptoms and get instant AI-powered veterinary predictions,
          care suggestions, and nearby clinic locations.
        </p>

        <Link
          href="/symptom-checker"
          className="inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-8 py-3.5 text-sm font-semibold text-primary shadow-lg transition-transform hover:scale-105"
        >
          Check Pet Symptoms <ArrowDown className="h-4 w-4" />
        </Link>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-2 text-sm text-primary-foreground/65">
            <Heart className="h-4 w-4" />
            <span>Dogs, Cats & More</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-primary-foreground/65">
            <Shield className="h-4 w-4" />
            <span>Private & Secure</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-primary-foreground/65">
            <Activity className="h-4 w-4" />
            <span>Instant Results</span>
          </div>
        </div>
      </div>
    </section>
  )
}
