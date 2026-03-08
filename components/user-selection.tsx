"use client"

import { User, PawPrint } from "lucide-react"
import { cn } from "@/lib/utils"

type UserType = "human" | "pet"

interface UserSelectionProps {
  selected: UserType
  onSelect: (type: UserType) => void
}

export function UserSelection({ selected, onSelect }: UserSelectionProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
        Who needs help?
      </h2>
      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => onSelect("human")}
          className={cn(
            "flex flex-col items-center gap-3 rounded-xl border-2 px-8 py-6 transition-all",
            selected === "human"
              ? "border-primary bg-primary/5 text-primary shadow-md"
              : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:bg-primary/5"
          )}
        >
          <User className="h-8 w-8" />
          <span className="text-sm font-medium">Human</span>
        </button>
        <button
          type="button"
          onClick={() => onSelect("pet")}
          className={cn(
            "flex flex-col items-center gap-3 rounded-xl border-2 px-8 py-6 transition-all",
            selected === "pet"
              ? "border-primary bg-primary/5 text-primary shadow-md"
              : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:bg-primary/5"
          )}
        >
          <PawPrint className="h-8 w-8" />
          <span className="text-sm font-medium">Pet</span>
        </button>
      </div>
    </div>
  )
}
