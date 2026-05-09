"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

const mentors = [
  { id: "1", name: "Sarah Chen", role: "Senior Engineer", company: "Google", rating: 4.9, skills: ["Web Dev", "System Design"] },
  { id: "2", name: "Michael Rodriguez", role: "Engineering Manager", company: "Meta", rating: 4.8, skills: ["Leadership", "Interviews"] },
  { id: "3", name: "Rajesh Kumar", role: "Data Scientist", company: "Amazon", rating: 4.7, skills: ["ML", "Python"] },
  { id: "4", name: "Emily Watson", role: "Product Designer", company: "Figma", rating: 4.9, skills: ["UX", "Design Systems"] },
  { id: "5", name: "Priya Sharma", role: "DevOps Engineer", company: "Microsoft", rating: 4.8, skills: ["Cloud", "CI/CD"] },
  { id: "6", name: "Arjun Verma", role: "Backend Engineer", company: "Flipkart", rating: 4.7, skills: ["Java", "Spring Boot"] },
]

export default function MentorsList() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">

      <div className="flex flex-col gap-2 mb-6">
        <p className="text-sm uppercase tracking-[0.24em] text-primary">Mentor Network</p>
        <h2 className="text-3xl md:text-4xl font-bold">Available Mentors</h2>
        <p className="text-muted-foreground max-w-2xl">Browse mentors with experience at top companies and get one-on-one career support.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {mentors.map((mentor) => (
          <Link key={mentor.id} href={`/dashboard/mentors/${mentor.id}`}>
            <Card className="group overflow-hidden rounded-3xl border border-border/50 bg-card/90 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl cursor-pointer">
              <CardContent className="p-6">

                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold">{mentor.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {mentor.role} at {mentor.company}
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    {mentor.rating}
                  </div>
                </div>

                <div className="flex gap-2 mt-3 flex-wrap">
                  {mentor.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>

              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

    </div>
  )
}