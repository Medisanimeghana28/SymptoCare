"use client"

import { useState } from "react"
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const CONTACT_INFO = [
  {
    icon: Mail,
    title: "Email Us",
    detail: "support@symptocare.ai",
    sub: "We respond within 24 hours",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: "+91 98765 43210",
    sub: "Mon-Fri, 9AM-6PM IST",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    detail: "Medchal, Telangana",
    sub: "India",
  },
  {
    icon: Clock,
    title: "Office Hours",
    detail: "Monday - Friday",
    sub: "9:00 AM - 6:00 PM IST",
  },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
    }, 1500)
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-primary px-4 pb-12 pt-14 text-primary-foreground md:pb-20 md:pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1
            className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-5xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Get in Touch
          </h1>
          <p className="mx-auto max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/75 md:text-lg">
            Have a question, suggestion, or partnership inquiry? We would love to hear from you.
            Our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="bg-background px-4 py-12">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_INFO.map((info) => (
            <Card key={info.title} className="border-border bg-card shadow-sm">
              <CardContent className="flex flex-col items-center gap-2 p-6 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                  <info.icon className="h-5 w-5 text-primary" />
                </div>
                <h3
                  className="text-sm font-semibold text-card-foreground"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {info.title}
                </h3>
                <p className="text-sm font-medium text-foreground">{info.detail}</p>
                <p className="text-xs text-muted-foreground">{info.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="border-t border-border bg-secondary/30 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 flex flex-col items-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <MessageSquare className="h-6 w-6 text-primary" />
            </div>
            <h2
              className="text-2xl font-bold text-foreground md:text-3xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Send Us a Message
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Fill out the form below and our team will get back to you as soon as possible.
            </p>
          </div>

          {submitted ? (
            <Card className="border-border bg-card shadow-sm">
              <CardContent className="flex flex-col items-center gap-4 py-14 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  <CheckCircle2 className="h-8 w-8 text-accent" />
                </div>
                <h3
                  className="text-xl font-bold text-card-foreground"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Message Sent Successfully
                </h3>
                <p className="max-w-sm text-sm text-muted-foreground">
                  Thank you for reaching out. Our team will review your message and get back to
                  you within 24 hours.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                  className="mt-2"
                >
                  Send Another Message
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="first-name" className="text-sm font-medium text-card-foreground">
                        First Name
                      </Label>
                      <Input
                        id="first-name"
                        placeholder="John"
                        required
                        className="border-border bg-background"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="last-name" className="text-sm font-medium text-card-foreground">
                        Last Name
                      </Label>
                      <Input
                        id="last-name"
                        placeholder="Doe"
                        required
                        className="border-border bg-background"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email" className="text-sm font-medium text-card-foreground">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      required
                      className="border-border bg-background"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="subject" className="text-sm font-medium text-card-foreground">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      placeholder="How can we help you?"
                      required
                      className="border-border bg-background"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="message" className="text-sm font-medium text-card-foreground">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Write your message here..."
                      rows={5}
                      required
                      className="resize-none border-border bg-background"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                    size="lg"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Map placeholder / CTA */}
      <section className="bg-background px-4 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <h2
            className="mb-4 text-2xl font-bold text-foreground md:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Need Immediate Help?
          </h2>
          <p className="mb-6 text-sm text-muted-foreground md:text-base">
            If your pet is experiencing a medical emergency, please contact your nearest
            emergency veterinary clinic immediately. Do not wait for a response from our team.
          </p>
          <a
            href="tel:112"
            className="inline-flex items-center gap-2 rounded-full bg-destructive px-8 py-3 text-sm font-semibold text-primary-foreground shadow transition-transform hover:scale-105"
          >
            <Phone className="h-4 w-4" />
            Find Emergency Vet
          </a>
        </div>
      </section>
    </>
  )
}
