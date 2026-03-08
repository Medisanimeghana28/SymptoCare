"use client"

import { useState, useRef, useEffect, useMemo } from "react"
import Link from "next/link"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import {
  Send,
  Loader2,
  User,
  Bot,
  PawPrint,
  ArrowLeft,
  Trash2,
  Sparkles,
  MapPin,
  AlertTriangle,
  Heart,
  ImagePlus,
  X,
  Dog,
  Cat,
  Bird,
  Rabbit,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { LocationSection } from "@/components/location-section"

const QUICK_PROMPTS = [
  "My dog is lethargic and not eating",
  "My cat is vomiting frequently",
  "My pet has been scratching excessively",
  "My dog has diarrhea for 2 days",
  "My cat is sneezing and has watery eyes",
  "My pet is limping on its hind leg",
  "My bird is losing feathers",
  "My rabbit isn't eating hay",
]

const PET_TYPES = [
  { icon: Dog, label: "Dog" },
  { icon: Cat, label: "Cat" },
  { icon: Bird, label: "Bird" },
  { icon: Rabbit, label: "Other" },
]

function getMessageText(message: { parts?: Array<{ type: string; text?: string }> }): string {
  if (!message.parts || !Array.isArray(message.parts)) return ""
  return message.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("")
}

function MarkdownContent({ content }: { content: string }) {
  const html = useMemo(() => {
    let result = content
    // Bold
    result = result.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    // Italic
    result = result.replace(/\*(.+?)\*/g, "<em>$1</em>")
    // H3
    result = result.replace(/^### (.+)$/gm, '<h3 class="text-base font-semibold text-foreground mt-4 mb-2">$1</h3>')
    // H2
    result = result.replace(/^## (.+)$/gm, '<h2 class="text-lg font-bold text-foreground mt-5 mb-2" style="font-family:var(--font-heading)">$1</h2>')
    // Unordered list items
    result = result.replace(/^- (.+)$/gm, '<li class="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"><span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"></span><span>$1</span></li>')
    // Wrap consecutive <li> in <ul>
    result = result.replace(/((?:<li[^>]*>.*?<\/li>\n?)+)/g, '<ul class="flex flex-col gap-1.5 my-2">$1</ul>')
    // Paragraphs - lines that aren't already wrapped
    result = result.replace(/^(?!<[hul])((?!<li).+)$/gm, '<p class="text-sm leading-relaxed text-muted-foreground">$1</p>')
    return result
  }, [content])

  return <div dangerouslySetInnerHTML={{ __html: html }} />
}

export default function SymptomCheckerPage() {
  const [petType, setPetType] = useState<string>("Dog")
  const [input, setInput] = useState("")
  const [showLocation, setShowLocation] = useState(false)
  const [imageFiles, setImageFiles] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/symptom-chat",
        prepareSendMessagesRequest: ({ messages }) => ({
          body: {
            messages,
            petType,
          },
        }),
      }),
    [petType]
  )

  const { messages, sendMessage, status, setMessages } = useChat({ transport })

  const isStreaming = status === "streaming" || status === "submitted"

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if ((!input.trim() && imageFiles.length === 0) || isStreaming) return

    const files = imageFiles.length > 0 ? imageFiles : undefined
    sendMessage({
      text: input || "Please analyze the attached image(s) for my pet's symptoms.",
      files: files?.map((file) => new File([file], file.name, { type: file.type })),
    })
    setInput("")
    setImageFiles([])
    setImagePreviews([])
  }

  const handleQuickPrompt = (prompt: string) => {
    if (isStreaming) return
    sendMessage({ text: prompt })
    setInput("")
  }

  const handleClear = () => {
    setMessages([])
    setShowLocation(false)
    setImageFiles([])
    setImagePreviews([])
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    const newFiles = files.slice(0, 3 - imageFiles.length) // max 3 images
    setImageFiles((prev) => [...prev, ...newFiles])

    newFiles.forEach((file) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result as string])
      }
      reader.readAsDataURL(file)
    })

    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const removeImage = (index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index))
    setImagePreviews((prev) => prev.filter((_, i) => i !== index))
  }

  const hasMessages = messages.length > 0

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-background">
      {/* Page Header */}
      <div className="border-b border-border bg-card px-4 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="Back to home"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1
                className="flex items-center gap-2 text-lg font-bold text-foreground"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <Sparkles className="h-5 w-5 text-primary" />
                Pet Symptom Checker
              </h1>
              <p className="text-xs text-muted-foreground">
                AI-Powered Veterinary Insights
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasMessages && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClear}
                className="gap-1.5 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Pet type selector */}
      <div className="border-b border-border bg-card/50 px-4 py-3">
        <div className="mx-auto flex max-w-3xl items-center justify-center gap-2">
          {PET_TYPES.map((pet) => (
            <button
              key={pet.label}
              onClick={() => { setPetType(pet.label); handleClear() }}
              className={cn(
                "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
                petType === pet.label
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
              )}
            >
              <pet.icon className="h-4 w-4" />
              {pet.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto max-w-3xl">
          {!hasMessages ? (
            /* Welcome State */
            <div className="flex flex-col items-center gap-8 pt-8">
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                  <PawPrint className="h-8 w-8 text-primary" />
                </div>
                <h2
                  className="text-xl font-bold text-foreground"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Describe Your {petType}&apos;s Symptoms
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                  Tell me about your pet&apos;s symptoms and I&apos;ll provide an AI-powered analysis with possible conditions, severity assessment, and care suggestions.
                </p>
              </div>

              {/* Quick Prompts */}
              <div className="flex w-full max-w-lg flex-col gap-3">
                <span className="text-center text-xs font-medium text-muted-foreground">
                  Try a quick prompt
                </span>
                <div className="flex flex-wrap justify-center gap-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handleQuickPrompt(prompt)}
                      className="rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium text-muted-foreground shadow-sm transition-all hover:border-primary hover:bg-primary/5 hover:text-primary"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Safety note */}
              <Card className="w-full max-w-lg border-destructive/20 bg-destructive/5">
                <CardContent className="flex items-start gap-3 p-4">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">Important:</strong> If your pet is experiencing a medical emergency (difficulty breathing, poisoning, seizures, severe injury), please contact your nearest emergency veterinary clinic immediately. This tool provides preliminary guidance only.
                  </p>
                </CardContent>
              </Card>
            </div>
          ) : (
            /* Messages */
            <div className="flex flex-col gap-6">
              {messages.map((message) => {
                const text = getMessageText(message)
                if (!text) return null

                const isUser = message.role === "user"

                return (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-3",
                      isUser ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    {/* Avatar */}
                    <div
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                        isUser ? "bg-primary/10" : "bg-accent/10"
                      )}
                    >
                      {isUser ? (
                        <User className="h-4 w-4 text-primary" />
                      ) : (
                        <Bot className="h-4 w-4 text-accent" />
                      )}
                    </div>

                    {/* Message Bubble */}
                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl px-4 py-3",
                        isUser
                          ? "bg-primary text-primary-foreground"
                          : "border border-border bg-card shadow-sm"
                      )}
                    >
                      {isUser ? (
                        <div className="flex flex-col gap-2">
                          {/* Render attached images */}
                          {message.parts
                            ?.filter((p) => p.type === "file" && (p as { type: "file"; mediaType: string; url: string }).mediaType?.startsWith("image/"))
                            .map((p, i) => {
                              const filePart = p as { type: "file"; mediaType: string; url: string }
                              return (
                                <img
                                  key={i}
                                  src={filePart.url}
                                  alt={`Attached pet symptom image ${i + 1}`}
                                  className="max-h-48 rounded-lg object-cover"
                                />
                              )
                            })}
                          {text && <p className="text-sm leading-relaxed">{text}</p>}
                        </div>
                      ) : (
                        <MarkdownContent content={text} />
                      )}
                    </div>
                  </div>
                )
              })}

              {/* Streaming indicator */}
              {isStreaming && messages[messages.length - 1]?.role !== "assistant" && (
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10">
                    <Bot className="h-4 w-4 text-accent" />
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground">Analyzing your pet&apos;s symptoms...</span>
                  </div>
                </div>
              )}

              {/* Post-response actions */}
              {hasMessages && !isStreaming && messages[messages.length - 1]?.role === "assistant" && (
                <div className="flex flex-wrap gap-2 pl-11">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 text-xs"
                    onClick={() => setShowLocation(true)}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Find Nearby Vet Clinics
                  </Button>
                  <Badge
                    variant="outline"
                    className="flex items-center gap-1 border-accent/30 text-accent"
                  >
                    <Heart className="h-3 w-3" />
                    AI Analysis Complete
                  </Badge>
                </div>
              )}

              {/* Location section */}
              {showLocation && (
                <div className="mt-4">
                  <LocationSection onClose={() => setShowLocation(false)} />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-border bg-card px-4 py-4">
        <div className="mx-auto max-w-3xl">
          {/* Image Previews */}
          {imagePreviews.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {imagePreviews.map((src, idx) => (
                <div key={idx} className="group relative">
                  <img
                    src={src}
                    alt={`Upload preview ${idx + 1}`}
                    className="h-20 w-20 rounded-lg border border-border object-cover shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-primary-foreground opacity-0 shadow transition-opacity group-hover:opacity-100"
                    aria-label={`Remove image ${idx + 1}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
              {imageFiles.length < 3 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex h-20 w-20 items-center justify-center rounded-lg border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  aria-label="Add another image"
                >
                  <ImagePlus className="h-5 w-5" />
                </button>
              )}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-end gap-3"
          >
            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageSelect}
              className="hidden"
              aria-label="Upload pet symptom images"
            />

            {/* Image upload button */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => fileInputRef.current?.click()}
              disabled={imageFiles.length >= 3}
              className="h-11 w-11 shrink-0 rounded-xl text-muted-foreground hover:text-primary"
              aria-label="Attach image"
            >
              <ImagePlus className="h-5 w-5" />
            </Button>

            <div className="relative flex-1">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSubmit(e)
                  }
                }}
                placeholder={`Describe your ${petType.toLowerCase()}'s symptoms or attach an image...`}
                rows={1}
                className="max-h-32 min-h-[44px] resize-none border-border bg-background pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary"
              />
            </div>

            <Button
              type="submit"
              disabled={(!input.trim() && imageFiles.length === 0) || isStreaming}
              size="icon"
              className="h-11 w-11 shrink-0 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isStreaming ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </form>
          <p className="mt-2 text-center text-[10px] text-muted-foreground">
            Attach up to 3 images (skin issues, injuries, etc.) for visual analysis. Always consult a veterinarian for proper diagnosis.
          </p>
        </div>
      </div>
    </div>
  )
}
