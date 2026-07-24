import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DesignForm } from "@/components/design-form"

export const metadata = {
  title: "Design Your System — ArchAI",
  description: "Describe your application and generate a production-ready system architecture.",
}

export default function DesignPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <DesignForm />
      </main>
      <Footer />
    </div>
  )
}
