"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function DesignForm() {
  const router = useRouter()

  const [appDescription, setAppDescription] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!appDescription.trim()) return

    setIsLoading(true)

    try {
      sessionStorage.removeItem("architectureReport")
      router.push("/design/report")
      const response = await fetch("http://127.0.0.1:8000/generate", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    appDescription,
  }),
})

if (!response.body) {
  throw new Error("No response body")
}
const reader = response.body.getReader();
const decoder = new TextDecoder();

let report = "";

while (true) {
  const { done, value } = await reader.read();

  if (done) break;

  const chunk = decoder.decode(value, { stream: true });

  report += chunk;

  // Count Mermaid fences
  const mermaidBlocks =
    (report.match(/```mermaid/g) || []).length;

  const closingFences =
    (report.match(/```/g) || []).length - mermaidBlocks;

  // If we're inside an unfinished Mermaid block,
  // don't notify the report page yet.
  if (mermaidBlocks > closingFences) {
    continue;
  }

  sessionStorage.setItem("architectureReport", report);
  window.dispatchEvent(new Event("report-update"));
}

// Final update after the stream ends
sessionStorage.setItem("architectureReport", report);
window.dispatchEvent(new Event("report-update"));
    } catch (error) {
      console.error(error)
      alert("Failed to generate architecture.")
      router.push("/design")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl">
        <div className="rounded-lg border border-border bg-card p-8 sm:p-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-3">
              Design Your System
            </h1>

            <p className="text-base text-muted-foreground">
              Describe your application and generate a production-ready
              architecture.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <textarea
              value={appDescription}
              onChange={(e) =>
                setAppDescription(e.target.value)
              }
              placeholder="Describe your application idea..."
              className="w-full min-h-48 rounded-lg border border-input bg-background p-4"
            />

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full"
            >
              {isLoading
                ? "Generating..."
                : "Generate Architecture"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}