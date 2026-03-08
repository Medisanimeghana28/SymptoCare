"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { HeroSection } from "@/components/hero-section"
import {
  Shield,
  Clock,
  MapPin,
  Heart,
  PawPrint,
  ArrowRight,
  Lightbulb,
  ShieldAlert,
  Rocket,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Apple,
  Moon,
  Dumbbell,
  Thermometer,
  Pill,
  Siren,
  Smartphone,
  Globe,
  Bot,
  Microscope,
  Watch,
  Wifi,
  Dog,
  Cat,
  Bird,
  Rabbit,
} from "lucide-react"

/* ────────── animated counter ────────── */
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-heading)" }}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

/* ────────── data ────────── */
const FEATURES = [
  { icon: Shield, title: "Private & Secure", description: "Your pet's health data is never stored or shared. Analysis happens in real-time." },
  { icon: Clock, title: "Instant Results", description: "Get AI-powered veterinary insights in seconds, not hours." },
  { icon: MapPin, title: "Find Nearby Vets", description: "Locate veterinary clinics and pet hospitals based on your current location." },
]

const PET_TYPES = [
  { icon: Dog, name: "Dogs", description: "From puppies to seniors, analyze symptoms for all dog breeds." },
  { icon: Cat, name: "Cats", description: "Feline health analysis for indoor and outdoor cats." },
  { icon: Bird, name: "Birds", description: "Symptom checking for parrots, canaries, and other pet birds." },
  { icon: Rabbit, name: "Small Pets", description: "Rabbits, hamsters, guinea pigs, and other small animals." },
]

const PET_CARE_TIPS = [
  { icon: Droplets, title: "Fresh Water Always", tip: "Ensure your pet has access to clean, fresh water at all times. Dehydration can cause serious health issues in pets, especially during hot weather.", category: "Hydration" },
  { icon: Apple, title: "Balanced Nutrition", tip: "Feed your pet high-quality food appropriate for their species, age, and size. Avoid feeding human food that can be toxic to animals.", category: "Nutrition" },
  { icon: Moon, title: "Regular Sleep", tip: "Pets need consistent sleep schedules. Dogs need 12-14 hours, cats 12-16 hours, and puppies even more for healthy development.", category: "Rest" },
  { icon: Dumbbell, title: "Daily Exercise", tip: "Regular physical activity prevents obesity and behavioral issues. Dogs need daily walks, cats need playtime, and birds need flight time.", category: "Fitness" },
  { icon: Heart, title: "Regular Vet Checkups", tip: "Schedule annual veterinary exams even when your pet seems healthy. Early detection of diseases leads to better outcomes.", category: "Prevention" },
  { icon: Thermometer, title: "Watch for Warning Signs", tip: "Monitor changes in eating, drinking, bathroom habits, energy levels, and behavior. These often indicate underlying health issues.", category: "Monitoring" },
]

const PRECAUTIONS = [
  { icon: ShieldAlert, title: "AI is Not a Veterinarian", description: "Our AI provides preliminary guidance only. Always consult a licensed veterinarian for proper diagnosis and treatment of your pet's conditions." },
  { icon: Pill, title: "Never Self-Medicate Pets", description: "Human medications can be fatal to animals. Never give your pet any medication without explicit veterinary approval." },
  { icon: Siren, title: "Know Pet Emergencies", description: "Difficulty breathing, seizures, poisoning, bloating, or trauma require immediate emergency vet care. Call your vet or emergency clinic right away." },
  { icon: Thermometer, title: "Track Symptom Changes", description: "Document how your pet's symptoms change over time, including duration, frequency, and triggers. This helps vets make accurate diagnoses." },
]

const SUGGESTIONS = [
  { title: "Describe Symptoms in Detail", description: "Include when symptoms started, your pet's species/breed, age, weight, and any changes in behavior, appetite, or energy levels." },
  { title: "Upload Clear Photos", description: "For skin issues, injuries, or visible symptoms, upload well-lit, close-up photos from multiple angles for better AI analysis." },
  { title: "Mention Recent Changes", description: "Tell us about diet changes, new environments, contact with other animals, or recent stressful events that might affect your pet." },
  { title: "Enable Location Services", description: "Allow location access to find the nearest veterinary clinics, pet hospitals, and 24-hour emergency animal care centers." },
  { title: "Use Reports with Your Vet", description: "Share the AI analysis with your veterinarian. It helps them understand your concerns and can speed up the consultation." },
  { title: "Save for Quick Access", description: "Bookmark SymptoCare AI for instant access during pet emergencies, especially late at night when regular vets are closed." },
]

const FUTURE_POSSIBILITIES = [
  { icon: Smartphone, title: "Pet Wearable Integration", description: "Connect smart pet collars and GPS trackers to monitor activity levels, heart rate, and location in real-time.", timeline: "Coming Soon" },
  { icon: Globe, title: "Multi-Language Support", description: "Describe your pet's symptoms in Hindi, Telugu, Tamil, and 15+ regional languages for accessible pet care guidance.", timeline: "In Development" },
  { icon: Bot, title: "Pet Health Companion", description: "An AI assistant that learns your pet's health history and sends vaccination reminders, feeding schedules, and wellness tips.", timeline: "Planned" },
  { icon: Microscope, title: "Lab Report Analysis", description: "Upload your pet's blood work, X-rays, or ultrasound images and get AI-powered interpretation with visual highlights.", timeline: "Research Phase" },
  { icon: Watch, title: "Behavior Monitoring", description: "AI analysis of your pet's daily behavior patterns to detect early signs of illness, anxiety, or discomfort.", timeline: "Research Phase" },
  { icon: Wifi, title: "Offline Mode", description: "Download basic symptom checking models for use without internet, perfect for travel or rural areas with limited connectivity.", timeline: "Planned" },
]

const TESTIMONIALS = [
  { name: "Priya R.", text: "My dog was acting strange and SymptoCare AI helped me understand it might be a digestive issue. The vet confirmed it! So grateful for this tool.", pet: "Dog Owner" },
  { name: "Ankit S.", text: "At 2 AM when my cat started vomiting, this app helped me decide it needed emergency care. The vet said we came just in time.", pet: "Cat Owner" },
  { name: "Meera K.", text: "As a first-time pet parent, I panic at every little thing. SymptoCare AI helps me understand what is serious and what can wait.", pet: "Puppy Parent" },
]

export default function Home() {
  const [tipIndex, setTipIndex] = useState(0)

  const nextTip = () => setTipIndex((prev) => (prev + 1) % PET_CARE_TIPS.length)
  const prevTip = () => setTipIndex((prev) => (prev - 1 + PET_CARE_TIPS.length) % PET_CARE_TIPS.length)

  // Auto-rotate tips
  useEffect(() => {
    const interval = setInterval(nextTip, 5000)
    return () => clearInterval(interval)
  }, [])

  const currentTip = PET_CARE_TIPS[tipIndex]

  return (
    <>
      <HeroSection />

      {/* Feature cards */}
      <section className="bg-background px-4 py-12 md:py-16">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {FEATURES.map((feat) => (
            <Card key={feat.title} className="border-border bg-card shadow-sm transition-shadow hover:shadow-md">
              <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <feat.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-card-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                  {feat.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Pet Types We Support */}
      <section className="border-t border-border bg-secondary/30 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex flex-col items-center gap-2 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <PawPrint className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl" style={{ fontFamily: "var(--font-heading)" }}>
              Pets We Care For
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Our AI is trained to understand symptoms across various pet types.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PET_TYPES.map((pet) => (
              <Card key={pet.name} className="border-border bg-card shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                    <pet.icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="text-base font-semibold text-card-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                    {pet.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{pet.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Stats */}
      <section className="border-y border-border bg-background px-4 py-14">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 text-center md:flex-row md:justify-between md:text-left">
          {[
            { target: 25000, suffix: "+", label: "Pet Symptom Checks" },
            { target: 97, suffix: "%", label: "Accuracy Rate" },
            { target: 24, suffix: "/7", label: "Always Available" },
            { target: 150, suffix: "+", label: "Pet Conditions" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pet Care Tips Carousel */}
      <section className="bg-secondary/30 px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex flex-col items-center gap-2 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
              <Lightbulb className="h-6 w-6 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl" style={{ fontFamily: "var(--font-heading)" }}>
              Pet Care Tips
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Essential advice to keep your furry, feathered, or scaly friends healthy and happy.
            </p>
          </div>

          <div className="relative">
            <Card className="mx-auto max-w-2xl border-border bg-card shadow-sm">
              <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
                <Badge variant="secondary" className="text-xs">{currentTip.category}</Badge>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <currentTip.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-card-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                  {currentTip.title}
                </h3>
                <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">{currentTip.tip}</p>
                <div className="flex items-center gap-4 pt-2">
                  <button
                    onClick={prevTip}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    aria-label="Previous tip"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="flex gap-1.5">
                    {PET_CARE_TIPS.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setTipIndex(i)}
                        className={`h-2 rounded-full transition-all ${i === tipIndex ? "w-6 bg-primary" : "w-2 bg-border hover:bg-muted-foreground/40"}`}
                        aria-label={`Go to tip ${i + 1}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={nextTip}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    aria-label="Next tip"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main CTA */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <Card className="border-primary/20 bg-primary/5 shadow-lg">
            <CardContent className="flex flex-col items-center gap-5 p-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <PawPrint className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                Worried About Your Pet?
              </h3>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Describe your pet's symptoms and get instant AI-powered veterinary insights with possible conditions, severity assessment, and care suggestions.
              </p>
              <Link
                href="/symptom-checker"
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow transition-transform hover:scale-105"
              >
                Check Pet Symptoms <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Precautions */}
      <section className="border-t border-border bg-secondary/30 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex flex-col items-center gap-2 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
              <ShieldAlert className="h-6 w-6 text-destructive" />
            </div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl" style={{ fontFamily: "var(--font-heading)" }}>
              Important Precautions
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Please keep these safety guidelines in mind when using SymptoCare AI for your pet.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {PRECAUTIONS.map((item) => (
              <Card key={item.title} className="border-destructive/10 bg-card shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="flex gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
                    <item.icon className="h-5 w-5 text-destructive" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-sm font-semibold text-card-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Suggestions for Best Results */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex flex-col items-center gap-2 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Lightbulb className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl" style={{ fontFamily: "var(--font-heading)" }}>
              Tips for Best Results
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Follow these suggestions to get the most accurate analysis for your pet.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SUGGESTIONS.map((item, i) => (
              <Card key={item.title} className="border-border bg-card shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="flex gap-4 p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-semibold text-card-foreground">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Future Possibilities Roadmap */}
      <section className="border-t border-border bg-secondary/30 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex flex-col items-center gap-2 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
              <Rocket className="h-6 w-6 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl" style={{ fontFamily: "var(--font-heading)" }}>
              Future Possibilities
            </h2>
            <p className="max-w-lg text-sm text-muted-foreground">
              We are constantly innovating to make pet care smarter and more accessible.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FUTURE_POSSIBILITIES.map((item) => (
              <Card key={item.title} className="border-border bg-card shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col gap-3 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                      <item.icon className="h-5 w-5 text-accent" />
                    </div>
                    <Badge variant="outline" className="text-[10px] font-medium">{item.timeline}</Badge>
                  </div>
                  <h3 className="text-sm font-semibold text-card-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-10 text-2xl font-bold text-foreground md:text-3xl" style={{ fontFamily: "var(--font-heading)" }}>
            Trusted by Pet Parents
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="border-border bg-card shadow-sm">
                <CardContent className="flex flex-col gap-3 p-6">
                  <p className="text-sm italic leading-relaxed text-muted-foreground">"{t.text}"</p>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xs font-semibold text-card-foreground">{t.name}</span>
                    <Badge variant="secondary" className="text-[10px]">{t.pet}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary px-4 py-16 text-center">
        <div className="mx-auto max-w-2xl">
          <PawPrint className="mx-auto mb-4 h-10 w-10 text-primary-foreground/80" />
          <h2
            className="mb-4 text-2xl font-bold text-primary-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Your Pet Deserves the Best Care
          </h2>
          <p className="mb-8 text-primary-foreground/75">
            Get instant AI-powered veterinary insights anytime, anywhere. Free, fast, and confidential.
          </p>
          <Link
            href="/symptom-checker"
            className="inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-8 py-3 text-sm font-semibold text-primary shadow transition-transform hover:scale-105"
          >
            Check Pet Symptoms Now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
