"use client"

import { AlertTriangle, CheckCircle2, Stethoscope, Pill, ShieldAlert } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export interface Prediction {
  disease: string
  confidence: number
  severity: "low" | "medium" | "high"
  firstAid: string[]
  description: string
}

interface PredictionResultsProps {
  prediction: Prediction
}

function getSeverityColor(severity: "low" | "medium" | "high") {
  switch (severity) {
    case "low":
      return "bg-accent text-accent-foreground"
    case "medium":
      return "bg-chart-4 text-foreground"
    case "high":
      return "bg-destructive text-primary-foreground"
  }
}

function getConfidenceColor(confidence: number) {
  if (confidence >= 80) return "text-accent"
  if (confidence >= 50) return "text-chart-4"
  return "text-destructive"
}

export function PredictionResults({ prediction }: PredictionResultsProps) {
  return (
    <div className="flex flex-col gap-6">
      <h2
        className="flex items-center gap-2 text-xl font-bold text-foreground"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        <Stethoscope className="h-5 w-5 text-primary" />
        AI Prediction
      </h2>

      {/* Disease Card */}
      <Card className="border-border bg-card shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-card-foreground">
              {prediction.disease}
            </CardTitle>
            <Badge className={getSeverityColor(prediction.severity)}>
              {prediction.severity === "high" && <AlertTriangle className="mr-1 h-3 w-3" />}
              {prediction.severity.charAt(0).toUpperCase() + prediction.severity.slice(1)} Severity
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {prediction.description}
          </p>

          {/* Confidence Score */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-card-foreground">Confidence Score</span>
              <span className={`text-sm font-bold ${getConfidenceColor(prediction.confidence)}`}>
                {prediction.confidence}%
              </span>
            </div>
            <Progress value={prediction.confidence} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* First Aid Card */}
      <Card className="border-border bg-card shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-card-foreground">
            <Pill className="h-5 w-5 text-accent" />
            First Aid Suggestions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-3">
            {prediction.firstAid.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <div className="flex items-start gap-3 rounded-lg bg-destructive/10 p-4">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
        <p className="text-xs leading-relaxed text-muted-foreground">
          <strong className="text-card-foreground">Disclaimer:</strong> This AI prediction is for informational purposes only
          and should not be considered a medical diagnosis. Always consult a qualified healthcare
          professional for proper diagnosis and treatment.
        </p>
      </div>
    </div>
  )
}
