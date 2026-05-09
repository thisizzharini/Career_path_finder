"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { 
  interviewQuestions, 
  getQuestionsByCategory, 
  categoryLabels,
  categoryDescriptions,
  type Question 
} from "@/lib/interview-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  ArrowLeft, 
  ChevronDown, 
  ChevronUp,
  Lightbulb,
  Users,
  Code,
  Brain,
  FolderOpen,
  CheckCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

const categoryIcons: Record<Question["category"], React.ElementType> = {
  hr: Users,
  technical: Code,
  behavioral: Brain,
  project: FolderOpen,
}

function PracticeContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category") as Question["category"] | null
  const [activeCategory, setActiveCategory] = useState<Question["category"]>(categoryParam || "hr")
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set())
  const [completedQuestions, setCompletedQuestions] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam)
    }
  }, [categoryParam])

  const toggleQuestion = (id: string) => {
    const newExpanded = new Set(expandedQuestions)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedQuestions(newExpanded)
  }

  const toggleCompleted = (id: string) => {
    const newCompleted = new Set(completedQuestions)
    if (newCompleted.has(id)) {
      newCompleted.delete(id)
    } else {
      newCompleted.add(id)
    }
    setCompletedQuestions(newCompleted)
  }

  const questions = getQuestionsByCategory(activeCategory)
  const completedCount = questions.filter(q => completedQuestions.has(q.id)).length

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
        <h1 className="text-3xl font-bold text-foreground">Interview Practice</h1>
        <p className="text-muted-foreground mt-1">
          Practice common interview questions with sample answers and tips
        </p>
      </div>

      {/* Category Tabs */}
      <Tabs value={activeCategory} onValueChange={(v) => setActiveCategory(v as Question["category"])}>
        <TabsList className="grid grid-cols-2 lg:grid-cols-4 mb-6">
          {(["hr", "technical", "behavioral", "project"] as const).map((cat) => {
            const Icon = categoryIcons[cat]
            return (
              <TabsTrigger key={cat} value={cat} className="gap-2">
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{categoryLabels[cat].split(" ")[0]}</span>
              </TabsTrigger>
            )
          })}
        </TabsList>

        {(["hr", "technical", "behavioral", "project"] as const).map((cat) => (
          <TabsContent key={cat} value={cat}>
            {/* Category Header */}
            <Card className="mb-6 border-border/50">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{categoryLabels[cat]}</CardTitle>
                    <CardDescription>{categoryDescriptions[cat]}</CardDescription>
                  </div>
                  <Badge variant="secondary">
                    {completedCount}/{questions.length} completed
                  </Badge>
                </div>
              </CardHeader>
            </Card>

            {/* Questions List */}
            <div className="space-y-4">
              {questions.map((question) => {
                const isExpanded = expandedQuestions.has(question.id)
                const isCompleted = completedQuestions.has(question.id)

                return (
                  <Card 
                    key={question.id} 
                    className={cn(
                      "border-border/50 transition-all",
                      isCompleted && "border-primary/50 bg-primary/5"
                    )}
                  >
                    <CardHeader 
                      className="cursor-pointer"
                      onClick={() => toggleQuestion(question.id)}
                    >
                      <div className="flex items-start gap-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleCompleted(question.id)
                          }}
                          className={cn(
                            "mt-1 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-colors",
                            isCompleted 
                              ? "bg-primary border-primary text-primary-foreground" 
                              : "border-muted-foreground"
                          )}
                        >
                          {isCompleted && <CheckCircle className="h-3 w-3" />}
                        </button>
                        <div className="flex-1">
                          <CardTitle className="text-base flex items-center gap-2">
                            {question.question}
                          </CardTitle>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant={
                              question.difficulty === "easy" ? "secondary" :
                              question.difficulty === "medium" ? "outline" : "destructive"
                            }>
                              {question.difficulty}
                            </Badge>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon">
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </CardHeader>
                    
                    {isExpanded && (
                      <CardContent className="pt-0 pl-13">
                        {/* Sample Answer */}
                        {question.sampleAnswer && (
                          <div className="mb-4">
                            <h4 className="font-medium text-foreground mb-2">Sample Answer</h4>
                            <p className="text-muted-foreground bg-muted/50 p-3 rounded-lg">
                              {question.sampleAnswer}
                            </p>
                          </div>
                        )}

                        {/* Tips */}
                        {question.tips && question.tips.length > 0 && (
                          <div>
                            <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                              <Lightbulb className="h-4 w-4 text-accent" />
                              Tips
                            </h4>
                            <ul className="space-y-1">
                              {question.tips.map((tip, idx) => (
                                <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                                  <span className="text-primary">•</span>
                                  {tip}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </CardContent>
                    )}
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

export default function PracticePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[400px]">Loading...</div>}>
      <PracticeContent />
    </Suspense>
  )
}
