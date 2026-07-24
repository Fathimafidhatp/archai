"use client"

import { Check } from "lucide-react"

const steps = [
  "Understanding your requirements",
  "Selecting technologies",
  "Generating architecture",
]

export function ArchitectureLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-8 flex justify-center">
          <div className="relative h-12 w-12">
            <div className="absolute inset-0 rounded-full border-2 border-border" />
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-foreground animate-spin" />
          </div>
        </div>

        <h1 className="mb-8 text-2xl font-semibold">
          Designing your architecture...
        </h1>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground">
                <Check className="h-3 w-3 text-background" />
              </div>

              <span className="text-sm text-muted-foreground">
                {step}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          Please wait while AI generates your architecture...
        </p>
      </div>
    </div>
  )
}