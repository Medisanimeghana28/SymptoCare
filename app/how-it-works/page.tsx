import type { Metadata } from "next"
import Link from "next/link"
import {
  PawPrint,
  FileText,
  Brain,
  Pill,
  MapPin,
  ArrowRight,
  MessageSquare,
  ImageIcon,
  BarChart3,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  ShieldAlert,
  Siren,
  ThermometerSun,
  Lightbulb,
  ClipboardList,
  Camera,
  Dog,
  Clock,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "How It Works - SymptoCare AI",
  description:
    "Learn how SymptoCare AI analyzes your pet's symptoms using artificial intelligence and provides instant veterinary predictions.",
}

const STEPS = [
  {
    number: "01",
    icon: PawPrint,
    title: "Select Your Pet Type",
    description:
      "Choose the type of pet you are checking symptoms for - dog, cat, bird, or other small animals. This helps the AI use the right veterinary knowledge base.",
    detail:
      "Our system uses specialized veterinary databases for different animal types, ensuring species-specific predictions and care suggestions.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Describe Symptoms",
    description:
      "Type a detailed description of your pet's symptoms in natural language. Include duration, severity, changes in behavior, appetite, and energy levels.",
    detail:
      "The more detail you provide, the better the prediction. Mention specifics like when symptoms started, your pet's age, breed, and what makes symptoms better or worse.",
  },
  {
    number: "03",
    icon: ImageIcon,
    title: "Upload Images (Optional)",
    description:
      "If applicable, upload photos of the affected area. Our image analysis can help identify skin conditions, wounds, eye issues, or visible symptoms.",
    detail:
      "Image analysis works best with clear, well-lit photos. Take close-up shots from multiple angles for skin issues, lumps, or injuries.",
  },
  {
    number: "04",
    icon: Brain,
    title: "AI Analysis",
    description:
      "Our AI engine processes your input using advanced NLP and machine learning models trained on veterinary medical records and case studies.",
    detail:
      "The prediction engine cross-references your pet's symptoms against thousands of known animal conditions, applying weighted scoring to generate confidence-rated predictions.",
  },
  {
    number: "05",
    icon: Pill,
    title: "Get Care Guidance",
    description:
      "Receive actionable care recommendations and home remedies while you arrange a veterinary consultation for your pet.",
    detail:
      "All suggestions follow established veterinary care guidelines. They are meant to help stabilize your pet, not replace professional veterinary diagnosis and treatment.",
  },
  {
    number: "06",
    icon: MapPin,
    title: "Find Nearby Vets",
    description:
      "Use your location to discover the closest veterinary clinics, pet hospitals, and 24/7 emergency animal care centers.",
    detail:
      "Our location service works globally, showing distance, phone numbers, and hours so you can quickly reach the right veterinary facility.",
  },
]

const FEATURES_DETAILED = [
  {
    icon: MessageSquare,
    title: "Natural Language Input",
    description:
      "No need for medical jargon. Describe symptoms the way you would tell a friend, and our AI understands.",
  },
  {
    icon: BarChart3,
    title: "Confidence Scoring",
    description:
      "Every prediction comes with a confidence level, so you know how likely the condition is based on your description.",
  },
  {
    icon: AlertCircle,
    title: "Severity Classification",
    description:
      "Conditions are marked as mild, moderate, severe, or critical to help you prioritize your next steps.",
  },
  {
    icon: CheckCircle2,
    title: "Actionable Care Tips",
    description:
      "Step-by-step care instructions reviewed by veterinary professionals, tailored to the predicted condition.",
  },
]

const SAFETY_GUIDELINES = [
  {
    icon: ShieldAlert,
    title: "AI is Not a Veterinarian",
    description: "Always treat AI predictions as preliminary guidance. Consult a licensed veterinarian before making any treatment decisions for your pet.",
  },
  {
    icon: Pill,
    title: "Never Self-Medicate Pets",
    description: "Human medications can be fatal to animals. Never give your pet any medication without explicit veterinary approval.",
  },
  {
    icon: Siren,
    title: "Know Pet Emergencies",
    description: "For difficulty breathing, poisoning, seizures, bloating, or severe injury, take your pet to an emergency vet immediately.",
  },
  {
    icon: ThermometerSun,
    title: "Monitor Symptom Changes",
    description: "Document how your pet's symptoms evolve. Worsening symptoms require urgent veterinary attention, even if initial analysis suggested low severity.",
  },
]

const PRO_TIPS = [
  {
    icon: ClipboardList,
    title: "Include pet details",
    description: "Mention your pet's species, breed, age, weight, and any pre-existing conditions for more accurate results.",
  },
  {
    icon: Camera,
    title: "Use high-quality images",
    description: "Photograph affected areas in good lighting at close range. Multiple angles help the AI understand the full picture.",
  },
  {
    icon: Dog,
    title: "Check each pet separately",
    description: "Different pets may have different conditions even with similar symptoms. Always run individual checks for each animal.",
  },
  {
    icon: Clock,
    title: "Re-check if symptoms change",
    description: "If symptoms evolve or new ones appear, run a fresh analysis to get updated recommendations for your pet.",
  },
]

const FAQ_ITEMS = [
  {
    question: "Is SymptoCare AI a replacement for a veterinarian?",
    answer:
      "No. SymptoCare AI is an informational tool designed to help you understand your pet's symptoms better and take appropriate initial action. It is not a substitute for professional veterinary diagnosis or treatment. Always consult a licensed veterinarian for medical advice.",
  },
  {
    question: "What types of pets does it support?",
    answer:
      "SymptoCare AI supports dogs, cats, birds, and small pets like rabbits, hamsters, and guinea pigs. Our AI is trained on veterinary data covering common conditions for these animal types.",
  },
  {
    question: "How accurate are the predictions?",
    answer:
      "Our AI model achieves high accuracy rates across common pet conditions, but accuracy depends on the quality and detail of the symptom description provided. We always recommend using our predictions as a starting point and consulting a vet for confirmation.",
  },
  {
    question: "Is my pet's health data stored or shared?",
    answer:
      "No. We process all symptom data in real-time and do not store any personal or pet health information on our servers. Your privacy is our top priority.",
  },
  {
    question: "What should I do in a pet emergency?",
    answer:
      "If your pet is experiencing a life-threatening emergency (difficulty breathing, poisoning, seizures, severe bleeding, bloating), contact your nearest emergency veterinary clinic immediately. Do not wait for AI analysis in emergencies.",
  },
  {
    question: "Does the location feature work internationally?",
    answer:
      "Yes, our location-based facility finder works globally. It uses your browser's geolocation to find nearby veterinary clinics and pet hospitals wherever you are.",
  },
]

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary px-4 pb-12 pt-14 text-primary-foreground md:pb-20 md:pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1
            className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-5xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            How It Works
          </h1>
          <p className="mx-auto max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/75 md:text-lg">
            From symptom input to actionable veterinary guidance, here is how SymptoCare AI helps you
            care for your pet in six simple steps.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col gap-0">
            {STEPS.map((step, index) => (
              <div key={step.number} className="relative flex gap-6">
                {/* Vertical connector line */}
                {index < STEPS.length - 1 && (
                  <div className="absolute left-5 top-14 h-[calc(100%-2rem)] w-px bg-border" />
                )}

                {/* Number circle */}
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow">
                  {step.number}
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2 pb-10">
                  <div className="flex items-center gap-2">
                    <step.icon className="h-5 w-5 text-primary" />
                    <h3
                      className="text-lg font-semibold text-foreground"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground/75 italic">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features Detail */}
      <section className="border-t border-border bg-secondary/30 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2
            className="mb-10 text-center text-2xl font-bold text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Key Features
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES_DETAILED.map((feat) => (
              <Card key={feat.title} className="border-border bg-card shadow-sm">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                    <feat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3
                    className="text-sm font-semibold text-card-foreground"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {feat.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{feat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Precautions */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex flex-col items-center gap-2 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
              <ShieldAlert className="h-6 w-6 text-destructive" />
            </div>
            <h2
              className="text-2xl font-bold text-foreground md:text-3xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Safety & Precautions
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Your pet&apos;s safety is our top priority. Please keep these important guidelines in mind.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {SAFETY_GUIDELINES.map((item) => (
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

      {/* Pro Tips */}
      <section className="border-t border-border bg-secondary/30 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex flex-col items-center gap-2 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Lightbulb className="h-6 w-6 text-primary" />
            </div>
            <h2
              className="text-2xl font-bold text-foreground md:text-3xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Pro Tips for Better Results
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Follow these recommendations to get the most accurate AI analysis for your pet.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRO_TIPS.map((item) => (
              <Card key={item.title} className="border-border bg-card shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                    <item.icon className="h-5 w-5 text-primary" />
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

      {/* FAQ */}
      <section className="bg-background px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-10 flex flex-col items-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <HelpCircle className="h-6 w-6 text-primary" />
            </div>
            <h2
              className="text-2xl font-bold text-foreground md:text-3xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="rounded-xl border border-border bg-card px-5 shadow-sm"
              >
                <AccordionTrigger className="py-4 text-left text-sm font-medium text-card-foreground hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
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
            Ready to Check Your Pet&apos;s Symptoms?
          </h2>
          <p className="mb-8 text-primary-foreground/80">
            It takes less than a minute. Try the SymptoCare AI pet symptom checker now.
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
