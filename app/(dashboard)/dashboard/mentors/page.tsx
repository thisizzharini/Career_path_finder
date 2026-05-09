"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export default function MentorsLanding() {
  const router = useRouter()

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
      <div className="rounded-[2rem] border border-border/50 bg-card/95 p-10 shadow-2xl shadow-primary/10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">Mentor Network</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Connect with top mentors and level up faster.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Work with experienced professionals, get feedback on interviews, and career planning, and build a winning mindset.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button
                size="lg"
                onClick={() => router.push("/dashboard/mentors/list")}
                className="gap-3 px-6 py-4"
              >
                Browse mentors
              </Button>
              <Button
                variant="secondary"
                onClick={() => router.push("/dashboard/mentors/list")}
                className="gap-3 px-6 py-4"
              >
                Book a session
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: "1:1 Guidance", detail: "Personalized sessions with experts." },
              { title: "Interview Help", detail: "Mock interviews and feedback." },
              { title: "Career Growth", detail: "Build a smart roadmap." },
              
            ].map((item) => (
              <div key={item.title} className="rounded-[1.75rem] border border-border/50 bg-slate-950/80 p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
