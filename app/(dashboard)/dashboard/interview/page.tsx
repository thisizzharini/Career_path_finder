"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  FileText, 
  MessageSquare, 
  Target, 
  ArrowRight,
  Users,
  Code,
  Brain,
  FolderOpen,
  Sparkles,
  Zap
} from "lucide-react"
import { getQuestionCount } from "@/lib/interview-data"

// ✅ MAIN SECTIONS
const sections = [

  {
    title: "Interview Preparation",
    description: "Study questions and tips",
    icon: MessageSquare,
    href: "/dashboard/interview/practice",
  },
  {
    title: "Practice Zone",
    description: "Timed practice sessions with instant feedback",
    icon: Target,
    href: "/dashboard/interview/practice-zone",
  },
]

export default function InterviewPage() {
  const questionCounts = getQuestionCount()

  // ✅ FIXED CATEGORY ROUTES
  const questionCategories = [
    { 
      name: "HR Questions", 
      icon: Users, 
      count: questionCounts.hr, 
      href: "/dashboard/interview/practice?category=hr" 
    },
    { 
      name: "Technical Questions", 
      icon: Code, 
      count: questionCounts.technical, 
      href: "/dashboard/interview/practice?category=technical" 
    },
    { 
      name: "Behavioral Questions", 
      icon: Brain, 
      count: questionCounts.behavioral, 
      href: "/dashboard/interview/practice?category=behavioral" 
    },
    { 
      name: "Project Explanation", 
      icon: FolderOpen, 
      count: questionCounts.project, 
      href: "/dashboard/interview/practice?category=project" 
    },
  ]

  const totalQuestions = Object.values(questionCounts).reduce((a, b) => a + b, 0)

  return (
    <div className="max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Interview Readiness</h1>
        <p className="text-muted-foreground">
          Prepare for your dream job with our toolkit
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold">{totalQuestions}+</p>
            <p className="text-sm">Practice Questions</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold">4</p>
            <p className="text-sm">Categories</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold">Tips</p>
            <p className="text-sm">Sample Answers</p>
          </CardContent>
        </Card>

      </div>

      {/* Main Sections */}
      <h2 className="text-xl font-semibold mb-4">Get Started</h2>
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {sections.map((section) => (
          <Link key={section.title} href={section.href}>
            <Card className="cursor-pointer hover:shadow-lg transition">
              <CardHeader>
                <section.icon className="h-6 w-6 mb-2" />
                <CardTitle className="flex justify-between">
                  {section.title}
                  <ArrowRight className="h-4 w-4" />
                </CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      {/* Practice by Category */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Practice by Category</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="grid sm:grid-cols-2 gap-3">
            {questionCategories.map((category) => (
              <Link key={category.name} href={category.href}>
                <div className="flex justify-between p-4 border rounded cursor-pointer hover:bg-gray-100">
                  <span>{category.name}</span>
                  <Badge>{category.count}</Badge>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      <Card>
        <CardContent className="p-6 flex justify-between items-center">
          <div>
            <h3 className="font-semibold">Ready for Practice?</h3>
            <p className="text-sm text-muted-foreground">
              Try a quick session with instant feedback
            </p>
          </div>

          <Link href="/dashboard/interview/practice-zone">
            <Button>
              Start Practice
            </Button>
          </Link>
        </CardContent>
      </Card>

    </div>
  )
}