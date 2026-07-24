"use client"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import mermaid from "mermaid"


import { useEffect, useState } from "react"
import {
  ArrowLeft,
  Download,
  Copy,
  Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function ArchitectureReport() {
  const [copied, setCopied] = useState(false)
  const [report, setReport] = useState("")

  useEffect(() => {
  const updateReport = () => {
  setReport(sessionStorage.getItem("architectureReport") || "")
  }

  updateReport()

  window.addEventListener("report-update", updateReport)

  return () => {
    window.removeEventListener("report-update", updateReport)
  }
}, [])
  useEffect(() => {
  mermaid.initialize({
    startOnLoad: true,
    theme: "default",
  })

  mermaid.run()
}, [report])

  const handleCopyAll = async () => {
    await navigator.clipboard.writeText(report)

    setCopied(true)

    setTimeout(() => {
      setCopied(false)
    }, 2000)
  }

  const handleDownload = () => {
    const element = document.createElement("a")

    element.href =
      "data:text/markdown;charset=utf-8," +
      encodeURIComponent(report)

    element.download = "architecture-report.md"

    document.body.appendChild(element)

    element.click()

    document.body.removeChild(element)
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12">
  <Link href="/design">
    <button className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeft className="h-4 w-4" />
      Back to Design
    </button>
  </Link>

  <div className="mb-8">
    <h1 className="text-3xl font-bold">
      Architecture Report
    </h1>

    <p className="mt-2 text-muted-foreground">
      AI Generated Software Architecture
    </p>

    <div className="mt-6 flex gap-3">
      <Button
        variant="outline"
        onClick={handleDownload}
      >
        <Download className="mr-2 h-4 w-4" />
        Download Markdown
      </Button>

      <Button
        variant="outline"
        onClick={handleCopyAll}
      >
        {copied ? (
          <>
            <Check className="mr-2 h-4 w-4" />
            Copied
          </>
        ) : (
          <>
            <Copy className="mr-2 h-4 w-4" />
            Copy All
          </>
        )}
      </Button>
    </div>
  </div>

  <div className="rounded-xl border border-border bg-card p-8">
    <div className="prose max-w-none">
 <ReactMarkdown
  remarkPlugins={[remarkGfm]}
  components={{
    code({ className, children }) {
      const isMermaid = className === "language-mermaid"

      if (isMermaid) {
        return (
          <div className="mermaid">
            {children}
          </div>
        )
      }

      return (
        <code className={className}>
          {children}
        </code>
      )
    },
  }}
>
  {report || "Generating architecture..."}
</ReactMarkdown>
</div>
  </div>
</div>
  )
}