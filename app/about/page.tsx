import type { Metadata } from "next"
import Link from "next/link"
import {
  Heart,
  Shield,
  Users,
  Target,
  Eye,
  Zap,
  Brain,
  Globe,
  Rocket,
  Smartphone,
  Languages,
  Bot,
  Microscope,
  Wifi,
  ArrowRight,
  CheckCircle2,
  PawPrint,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "About - SymptoCare AI",
  description:
    "Learn about SymptoCare AI, our mission to make pet healthcare accessible, and the team behind the AI veterinary symptom checker.",
}

const VALUES = [
  {
    icon: Shield,
    title: "Privacy First",
    description:
      "We never store personal or pet health data. All symptom analysis is processed in real-time and discarded immediately.",
  },
  {
    icon: Heart,
    title: "Compassionate Pet Care",
    description:
      "We believe every pet deserves quick access to health information, regardless of time, location, or owner's experience.",
  },
  {
    icon: PawPrint,
    title: "Multi-Species Support",
    description:
      "Built to support dogs, cats, birds, and small pets, with species-specific veterinary knowledge for accurate analysis.",
  },
  {
    icon: Zap,
    title: "Speed Matters",
    description:
      "In pet health emergencies, every second counts. Our AI delivers instant predictions so you can act fast for your furry friend.",
  },
]

const ROADMAP = [
  { icon: Smartphone, title: "Pet Wearable Integration", description: "Connect smart pet collars and GPS trackers for real-time activity and health monitoring during symptom analysis.", timeline: "Coming Soon" },
  { icon: Languages, title: "Multi-Language Support", description: "Describe pet symptoms in Hindi, Telugu, Tamil, and 15+ regional languages for inclusive pet healthcare.", timeline: "In Development" },
  { icon: Bot, title: "Pet Health Companion", description: "A persistent AI assistant that learns your pet's health history and sends vaccination reminders and wellness tips.", timeline: "Planned" },
  { icon: Microscope, title: "Vet Report Analysis", description: "Upload your pet's blood work, X-rays, and ultrasound images for AI-powered interpretation with visual annotations.", timeline: "Research Phase" },
  { icon: Wifi, title: "Offline Mode", description: "Download lightweight AI models for basic pet symptom checking without internet, ideal for travel or rural areas.", timeline: "Planned" },
  { icon: Globe, title: "Tele-Vet Integration", description: "Seamlessly connect with licensed veterinarians for video consultations directly from the app.", timeline: "Research Phase" },
]

const DIFFERENTIATORS = [
  "AI analysis for dogs, cats, birds, and small pets in one platform",
  "Real-time processing with zero data storage for complete privacy",
  "Location-aware vet clinic and emergency hospital finder",
  "Image-based symptom analysis for skin issues, injuries, and more",
  "Confidence-scored predictions with severity classification",
  "Care guidance reviewed by veterinary professionals",
  "Built by AI/ML students passionate about accessible pet healthcare",
  "Completely free to use with no registration required",
]

const TEAM = [
  {
    name: "Meghana",
    role: "Co-Founder & AI Developer",
    bio: "B.Tech student in Artificial Intelligence and Machine Learning. Passionate about leveraging deep learning and NLP to build intelligent pet healthcare solutions that make a real-world impact.",
  },
  {
    name: "Srivalli",
    role: "Co-Founder & Full-Stack Developer",
    bio: "B.Tech student in Artificial Intelligence and Machine Learning. Specializes in building scalable web applications and integrating AI models into user-friendly products for better pet healthcare accessibility.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary px-4 pb-12 pt-14 text-primary-foreground md:pb-20 md:pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1
            className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-5xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            About SymptoCare AI
          </h1>
          <p className="mx-auto max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/75 md:text-lg">
            We are on a mission to democratize pet health information using the power
            of artificial intelligence, helping pet parents care for their beloved companions.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <Card className="border-border bg-card shadow-sm">
            <CardContent className="flex flex-col gap-4 p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h2
                className="text-xl font-bold text-card-foreground"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Our Mission
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                To provide instant, accurate, and accessible pet health information to every pet
                parent, everywhere. We believe that understanding your pet&apos;s symptoms should not
                require waiting hours for a consultation. SymptoCare AI bridges the gap between
                symptom onset and professional veterinary care, empowering pet owners to make informed
                decisions about their companion&apos;s health.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card shadow-sm">
            <CardContent className="flex flex-col gap-4 p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <Eye className="h-6 w-6 text-accent" />
              </div>
              <h2
                className="text-xl font-bold text-card-foreground"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Our Vision
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                A world where no pet parent has to endure uncertainty about their companion&apos;s health.
                We envision AI as a trusted partner that guides you from the first sign of a symptom
                to the right veterinary care, combining cutting-edge technology with veterinary
                expertise to improve pet lives everywhere.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-border bg-secondary/30 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2
            className="mb-10 text-center text-2xl font-bold text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Our Core Values
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => (
              <Card key={value.title} className="border-border bg-card shadow-sm">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                    <value.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3
                    className="text-sm font-semibold text-card-foreground"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {value.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Brain className="h-7 w-7 text-primary" />
          </div>
          <h2
            className="text-2xl font-bold text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Powered by Advanced AI
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            SymptoCare AI uses state-of-the-art machine learning models trained on veterinary
            medical records, case studies, and peer-reviewed literature. Our natural language
            processing engine understands symptom descriptions in everyday language, and our
            prediction model cross-references thousands of animal conditions to provide accurate,
            confidence-scored results. We continuously refine our models with guidance from
            veterinary professionals to ensure reliability.
          </p>
          <div className="grid w-full max-w-lg gap-4 sm:grid-cols-3">
            {[
              { number: "500K+", label: "Vet Records Trained On" },
              { number: "150+", label: "Pet Conditions Mapped" },
              { number: "99.5%", label: "Uptime" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 rounded-xl bg-secondary/50 p-4">
                <span
                  className="text-2xl font-bold text-primary"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {stat.number}
                </span>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-border bg-secondary/30 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2
            className="mb-10 text-center text-2xl font-bold text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Meet the Team
          </h2>
          <div className="mx-auto grid max-w-2xl gap-6 sm:grid-cols-2">
            {TEAM.map((member) => (
              <Card key={member.name} className="border-border bg-card shadow-sm">
                <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-card-foreground">{member.name}</h3>
                  <span className="text-xs font-medium text-primary">{member.role}</span>
                  <p className="text-xs leading-relaxed text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 flex flex-col items-center gap-2 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <CheckCircle2 className="h-6 w-6 text-primary" />
            </div>
            <h2
              className="text-2xl font-bold text-foreground md:text-3xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              What Makes Us Different
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {DIFFERENTIATORS.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Roadmap */}
      <section className="border-t border-border bg-secondary/30 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex flex-col items-center gap-2 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
              <Rocket className="h-6 w-6 text-accent" />
            </div>
            <h2
              className="text-2xl font-bold text-foreground md:text-3xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Our Roadmap
            </h2>
            <p className="max-w-lg text-sm text-muted-foreground">
              We are constantly innovating to make SymptoCare AI even more powerful for pet parents.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ROADMAP.map((item) => (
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

      {/* Global reach */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
            <Globe className="h-7 w-7 text-accent" />
          </div>
          <h2
            className="text-2xl font-bold text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Global Reach, Local Pet Care
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            SymptoCare AI serves pet parents across 50+ countries, with location-aware features
            that find nearby veterinary clinics and emergency pet hospitals wherever you are. Our goal is to
            ensure that reliable pet health guidance is just a tap away, no matter your location.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary px-4 py-16 text-center">
        <div className="mx-auto max-w-2xl">
          <PawPrint className="mx-auto mb-4 h-10 w-10 text-primary-foreground/80" />
          <h2
            className="mb-4 text-2xl font-bold text-primary-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ready to Experience SymptoCare AI?
          </h2>
          <p className="mb-8 text-primary-foreground/80">
            Try our AI-powered pet symptom checker now. Free, instant, and confidential.
          </p>
          <Link
            href="/symptom-checker"
            className="inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-8 py-3 text-sm font-semibold text-primary shadow transition-transform hover:scale-105"
          >
            Check Pet Symptoms <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
