"use client"

import Link from "next/link"
import { notFound } from "next/navigation"
import { getCareerById } from "@/lib/careers-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Clock,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  Building2,
  BookOpen,
  Wrench,
  GraduationCap,
  IndianRupee,
  Globe,
  FileText
} from "lucide-react"

export default function CareerDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const { id } = params

  const career = getCareerById(id)

  if (!career) {
    notFound()
  }

  return (
    <div className="max-w-5xl mx-auto">

      {/* Back Button */}
      <Link href="/dashboard/careers">
        <Button variant="ghost" className="mb-6 -ml-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Careers
        </Button>
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <Badge variant="secondary" className="mb-3 text-sm">
              {career.domain}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              {career.title}
            </h1>
            <p className="text-muted-foreground text-lg max-w-3xl">
              {career.description}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">

          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <IndianRupee className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-xs text-muted-foreground">India Salary</p>
                <p className="font-semibold">{career.salary.india}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <Globe className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-xs text-muted-foreground">Global Salary</p>
                <p className="font-semibold">{career.salary.global}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardContent className="p-4 flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-orange-600" />
              <div>
                <p className="text-xs text-muted-foreground">Growth</p>
                <p className="font-semibold">{career.growth}</p>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Skills Required
              </CardTitle>
              <CardDescription>What you need to learn</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {career.skills.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </CardContent>
          </Card>

          {/* Roadmap */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Roadmap
              </CardTitle>
            </CardHeader>
            <CardContent>
              {career.roadmap.map((step, index) => (
                <div key={index} className="mb-4">
                  <h3 className="font-semibold">
                    {index + 1}. {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Courses */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4" />
                Courses
              </CardTitle>
            </CardHeader>
            <CardContent>
              {career.courses.map((course, idx) => (
                <div key={idx} className="flex justify-between mb-2">
                  <span>{course.name}</span>
                  <Badge>{course.type}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          {/* Companies */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Building2 className="h-4 w-4" />
                Companies
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {career.companies.map((c) => (
                <Badge key={c}>{c}</Badge>
              ))}
            </CardContent>
          </Card>

          {/* Tools */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Wrench className="h-4 w-4" />
                Tools
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {career.tools.map((tool) => (
                <Badge key={tool}>{tool}</Badge>
              ))}
            </CardContent>
          </Card>

          {/* CTA */}
          <Card>
            <CardContent className="p-6 text-center space-y-4">
              <h3 className="font-semibold">Ready?</h3>
              <Link href="/dashboard/interview">
                <Button className="w-full">Prepare</Button>
              </Link>
              <Link href="/dashboard/chat">
                <Button variant="outline" className="w-full">
                  Ask AI
                </Button>
              </Link>
            </CardContent>
          </Card>

        </div>

      </div>
    </div>
  )
}