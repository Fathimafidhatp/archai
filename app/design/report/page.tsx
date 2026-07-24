import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArchitectureReport } from "@/components/architecture-report"

export const metadata = {
  title: "Architecture Report — ArchAI",
  description: "Review your generated software architecture.",
}

export default function ReportPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <ArchitectureReport />
      </main>
      <Footer />
    </div>
  )
}
