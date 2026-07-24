import { Network, Code2, Database, Rocket } from "lucide-react"

const features = [
  {
    icon: Network,
    title: "System Architecture",
    description:
      "Get a clear, scalable architecture with the right patterns, services, and data flows mapped out for your idea.",
  },
  {
    icon: Code2,
    title: "API Design",
    description:
      "Well-structured REST or GraphQL endpoints, request/response contracts, and versioning conventions out of the box.",
  },
  {
    icon: Database,
    title: "Database Planning",
    description: "Normalized schemas, relationships, indexes, and query patterns tuned for performance and growth.",
  },
  {
    icon: Rocket,
    title: "Deployment Strategy",
    description:
      "Infrastructure choices, environments, and CI/CD steps so you can ship to production with confidence.",
  },
]

export function Features() {
  return (
    <section id="features" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Everything you need to design
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            ArchAI turns a single app idea into a complete, production-ready blueprint across four core areas.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/20"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border">
                <feature.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-base font-semibold tracking-tight">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
