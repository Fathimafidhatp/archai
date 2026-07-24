"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
            Production-ready system design, powered by AI
          </span>

          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
            Design Better Systems in Minutes
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Generate production-ready software architectures, API designs,
            database schemas, and deployment plans from a simple app idea.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Link href="/design">
              <Button size="lg" className="group rounded-lg">
                Start Designing
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>

            <Link href="/design">
              <Button
                size="lg"
                variant="outline"
                className="rounded-lg bg-transparent"
              >
                View Docs
              </Button>
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-4xl overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full border border-border" />
            <span className="h-2.5 w-2.5 rounded-full border border-border" />
            <span className="h-2.5 w-2.5 rounded-full border border-border" />
            <span className="ml-3 text-xs text-muted-foreground">
              archai — system-design.md
            </span>
          </div>

          <pre className="overflow-x-auto p-6 text-left font-mono text-sm leading-relaxed text-muted-foreground">
            <code>{`# Input
"A realtime collaborative task board for teams."

# ArchAI Output
├─ Architecture   → Event-driven, WebSocket gateway
├─ API Design     → REST + WS, 14 endpoints
├─ Database       → PostgreSQL, indexed
└─ Deployment     → Vercel + Railway`}</code>
          </pre>
        </div>
      </div>
    </section>
  )
}