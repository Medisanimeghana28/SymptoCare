"use client"

import { useState, useRef } from "react"
import { Upload, X, Send, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

interface SymptomInputProps {
  userType: "human" | "pet"
  onSubmit: (symptoms: string, image: File | null) => void
  isLoading: boolean
}

export function SymptomInput({ userType, onSubmit, isLoading }: SymptomInputProps) {
  const [symptoms, setSymptoms] = useState("")
  const [image, setImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      const reader = new FileReader()
      reader.onloadend = () => setImagePreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImage(null)
    setImagePreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!symptoms.trim()) return
    onSubmit(symptoms, image)
  }

  const placeholder = userType === "human"
    ? "Describe your symptoms in detail... (e.g., I have a headache, mild fever, and sore throat for the past 2 days)"
    : "Describe your pet's symptoms in detail... (e.g., My dog has been lethargic, not eating, and has watery eyes for 3 days)"

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label htmlFor="symptoms" className="text-sm font-medium text-foreground">
        Describe {userType === "human" ? "your" : "your pet's"} symptoms
      </label>
      <Textarea
        id="symptoms"
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
        placeholder={placeholder}
        rows={5}
        className="resize-none border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary"
      />

      {/* Image Upload */}
      <div className="flex flex-col gap-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
          id="image-upload"
          aria-label="Upload an image of affected area"
        />

        {imagePreview ? (
          <div className="relative inline-block w-fit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagePreview}
              alt="Uploaded symptom image"
              className="h-32 w-32 rounded-lg border border-border object-cover"
            />
            <button
              type="button"
              onClick={removeImage}
              className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow-sm"
              aria-label="Remove image"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex w-fit items-center gap-2 rounded-lg border border-dashed border-border px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ImageIcon className="h-4 w-4" />
            <Upload className="h-4 w-4" />
            <span>Upload image (optional)</span>
          </button>
        )}
      </div>

      <Button
        type="submit"
        disabled={!symptoms.trim() || isLoading}
        className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
        size="lg"
      >
        {isLoading ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
            Analyzing Symptoms...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Analyze Symptoms
          </>
        )}
      </Button>
    </form>
  )
}
