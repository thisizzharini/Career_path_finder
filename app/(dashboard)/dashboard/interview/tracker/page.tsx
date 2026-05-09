"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { 
  ArrowLeft, 
  Target,
  TrendingUp,
  Award,
  Clock,
  Users,
  Code,
  Brain,
  FolderOpen,
  CheckCircle,
  Circle
} from "lucide-react"

const readinessCategories = [
  { 
    name: "HR Questions", 
    icon: Users, 
    progress: 0, 
    total: 4,
    completed: 0,
    color: "bg-chart-1"
  },
  { 
    name: "Technical Questions", 
    icon: Code, 
    progress: 0, 
    total: 4,
    completed: 0,
    color: "bg-chart-2"
  },
  { 
    name: "Behavioral Questions", 
    icon: Brain, 
    progress: 0, 
    total: 4,
    completed: 0,
    color: "bg-chart-3"
  },
  { 
    name: "Project Explanation", 
    icon: FolderOpen, 
    progress: 0, 
    total: 4,
    completed: 0,
    color: "bg-chart-4"
  },
]

const milestones = [
  { title: "Complete first practice session", completed: false },
  { title: "Practice all HR questions", completed: false },
  { title: "Practice all Technical questions", completed: false },
  { title: "Practice all Behavioral questions", completed: false },
  { title: "Practice all Project questions", completed: false },

  { title: "Complete 10 timed practice sessions", completed: false },
]

export default function TrackerPage() {
  const overallProgress = 0
  const completedMilestones = milestones.filter(m => m.completed).length

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <Link href="/dashboard/interview">
        <Button variant="ghost" className="mb-6 -ml-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Interview Readiness
        </Button>
      </Link>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Readiness Tracker</h1>
        <p className="text-muted-foreground mt-1">
          Track your interview preparation progress
        </p>
      </div>

      {/* Overall Score */}
      <Card className="mb-8 border-border/50 bg-gradient-to-br from-primary/5 to-primary/10">
        <CardContent className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-medium text-foreground">Overall Readiness</h2>
              <p className="text-sm text-muted-foreground">Based on your practice sessions</p>
            </div>
            <div className="text-right">
              <p className="text-5xl font-bold text-primary">{overallProgress}%</p>
              <p className="text-sm text-muted-foreground">Ready</p>
            </div>
          </div>
          <Progress value={overallProgress} className="h-4" />
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="border-border/50">
          <CardContent className="p-4 text-center">
            <Target className="h-6 w-6 mx-auto mb-2 text-chart-1" />
            <p className="text-2xl font-bold text-foreground">0</p>
            <p className="text-xs text-muted-foreground">Questions Practiced</p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4 text-center">
            <Clock className="h-6 w-6 mx-auto mb-2 text-chart-2" />
            <p className="text-2xl font-bold text-foreground">0h</p>
            <p className="text-xs text-muted-foreground">Practice Time</p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-6 w-6 mx-auto mb-2 text-chart-3" />
            <p className="text-2xl font-bold text-foreground">0</p>
            <p className="text-xs text-muted-foreground">Sessions Completed</p>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4 text-center">
            <Award className="h-6 w-6 mx-auto mb-2 text-chart-4" />
            <p className="text-2xl font-bold text-foreground">{completedMilestones}</p>
            <p className="text-xs text-muted-foreground">Milestones</p>
          </CardContent>
        </Card>
      </div>

      {/* Category Progress */}
      <Card className="mb-8 border-border/50">
        <CardHeader>
          <CardTitle>Progress by Category</CardTitle>
          <CardDescription>Track your preparation across different question types</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {readinessCategories.map((category) => (
            <div key={category.name}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <category.icon className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium text-foreground">{category.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {category.completed}/{category.total} completed
                </span>
              </div>
              <Progress 
                value={(category.completed / category.total) * 100} 
                className="h-2"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Milestones */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Milestones</CardTitle>
          <CardDescription>Complete these milestones to be fully interview-ready</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {milestones.map((milestone, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
              >
                {milestone.completed ? (
                  <CheckCircle className="h-5 w-5 text-chart-2 shrink-0" />
                ) : (
                  <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
                )}
                <span className={milestone.completed ? "text-muted-foreground line-through" : "text-foreground"}>
                  {milestone.title}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      <div className="mt-8 text-center">
        <Link href="/dashboard/interview/practice-zone">
          <Button size="lg">
            Start Practicing
          </Button>
        </Link>
      </div>
    </div>
  )
}
