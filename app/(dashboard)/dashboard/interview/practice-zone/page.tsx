"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { getRandomQuestion, getQuestionsByCategory, categoryLabels, type Question } from "@/lib/interview-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  ArrowLeft, 
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  Clock,
  Lightbulb,
  CheckCircle,
  Trophy,
  Target,
  Zap
} from "lucide-react"
import { cn } from "@/lib/utils"

type SessionState = "idle" | "category-select" | "practicing" | "reviewing" | "complete"

export default function PracticeZonePage() {
  const [sessionState, setSessionState] = useState<SessionState>("idle")
  const [selectedCategory, setSelectedCategory] = useState<Question["category"] | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null)
  const [questionPool, setQuestionPool] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answer, setAnswer] = useState("")
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [questionsAnswered, setQuestionsAnswered] = useState(0)
  const [showTips, setShowTips] = useState(false)
  const [sessionAnswers, setSessionAnswers] = useState<{question: string; answer: string; score: number}[]>([])

  const totalQuestionsInSession = 5

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    
    if (sessionState === "practicing" && !isPaused) {
      interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1)
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [sessionState, isPaused])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const selectCategory = (category: Question["category"]) => {
    setSelectedCategory(category)
    const questions = getQuestionsByCategory(category)
    // Shuffle and take 5 random questions
    const shuffled = [...questions].sort(() => Math.random() - 0.5).slice(0, totalQuestionsInSession)
    setQuestionPool(shuffled)
    setCurrentQuestion(shuffled[0])
    setCurrentQuestionIndex(0)
    setSessionState("practicing")
    setTimeElapsed(0)
    setAnswer("")
    setShowTips(false)
    setSessionAnswers([])
    setQuestionsAnswered(0)
  }

  const startSession = () => {
    setSessionState("category-select")
  }

  const calculateScore = (answerLength: number): number => {
    // Simple scoring based on answer length and completeness
    if (answerLength < 50) return 40
    if (answerLength < 100) return 60
    if (answerLength < 200) return 75
    if (answerLength < 400) return 85
    return 95
  }

  const submitAnswer = () => {
    const score = calculateScore(answer.length)
    setSessionAnswers(prev => [...prev, {
      question: currentQuestion?.question || "",
      answer: answer,
      score: score
    }])
    setQuestionsAnswered(prev => prev + 1)
    setSessionState("reviewing")
  }

  const nextQuestion = () => {
    const nextIndex = currentQuestionIndex + 1
    if (nextIndex >= totalQuestionsInSession) {
      setSessionState("complete")
    } else {
      setCurrentQuestionIndex(nextIndex)
      setCurrentQuestion(questionPool[nextIndex])
      setSessionState("practicing")
      setAnswer("")
      setShowTips(false)
    }
  }

  const resetSession = () => {
    setSessionState("idle")
    setSelectedCategory(null)
    setCurrentQuestion(null)
    setQuestionPool([])
    setCurrentQuestionIndex(0)
    setAnswer("")
    setTimeElapsed(0)
    setQuestionsAnswered(0)
    setShowTips(false)
    setIsPaused(false)
    setSessionAnswers([])
  }

  const getOverallScore = () => {
    if (sessionAnswers.length === 0) return 0
    return Math.round(sessionAnswers.reduce((acc, curr) => acc + curr.score, 0) / sessionAnswers.length)
  }

  const getScoreMessage = (score: number) => {
    if (score >= 90) return { message: "Excellent! You're interview ready!", color: "text-emerald-600" }
    if (score >= 75) return { message: "Great job! Keep practicing for perfection.", color: "text-blue-600" }
    if (score >= 60) return { message: "Good effort! Focus on adding more detail.", color: "text-amber-600" }
    return { message: "Keep practicing! Try to elaborate more.", color: "text-orange-600" }
  }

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
        <h1 className="text-3xl font-bold text-foreground">Practice Zone</h1>
        <p className="text-muted-foreground mt-1">
          Timed practice sessions with instant feedback
        </p>
      </div>

      {/* Session Stats - Always visible during practice */}
      {(sessionState === "practicing" || sessionState === "reviewing") && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-background">
            <CardContent className="p-4 text-center">
              <Clock className="h-5 w-5 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold text-foreground">{formatTime(timeElapsed)}</p>
              <p className="text-xs text-muted-foreground">Time Elapsed</p>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-gradient-to-br from-emerald-500/5 to-background">
            <CardContent className="p-4 text-center">
              <Target className="h-5 w-5 mx-auto mb-2 text-emerald-600" />
              <p className="text-2xl font-bold text-foreground">{currentQuestionIndex + 1}/{totalQuestionsInSession}</p>
              <p className="text-xs text-muted-foreground">Question</p>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-gradient-to-br from-amber-500/5 to-background">
            <CardContent className="p-4 text-center">
              <Badge variant="secondary" className="mb-2">
                {selectedCategory ? categoryLabels[selectedCategory].split(" ")[0] : "-"}
              </Badge>
              <p className="text-xs text-muted-foreground">Category</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Progress Bar */}
      {(sessionState === "practicing" || sessionState === "reviewing") && (
        <div className="mb-6">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Progress</span>
            <span>{Math.round((currentQuestionIndex / totalQuestionsInSession) * 100)}%</span>
          </div>
          <Progress value={(currentQuestionIndex / totalQuestionsInSession) * 100} className="h-2" />
        </div>
      )}

      {/* Idle State */}
      {sessionState === "idle" && (
        <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-background">
          <CardContent className="p-12 text-center">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mx-auto mb-6">
              <Zap className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Ready to Practice?</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              {"Answer 5 questions in your chosen category. Get instant feedback and improve your interview skills."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" onClick={startSession} className="gap-2">
                <Play className="h-5 w-5" />
                Start Practice Session
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Category Selection */}
      {sessionState === "category-select" && (
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Choose a Category</CardTitle>
            <CardDescription>Select the type of questions you want to practice</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              {(["hr", "technical", "behavioral", "project"] as const).map((category) => (
                <button
                  key={category}
                  onClick={() => selectCategory(category)}
                  className="p-6 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all text-left group"
                >
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {categoryLabels[category]}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category === "hr" && "Background, motivation, expectations"}
                    {category === "technical" && "Domain knowledge and problem-solving"}
                    {category === "behavioral" && "Past experiences using STAR method"}
                    {category === "project" && "Your work and contributions"}
                  </p>
                  <Badge variant="secondary" className="mt-3">
                    {getQuestionsByCategory(category).length} questions
                  </Badge>
                </button>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4" onClick={resetSession}>
              Cancel
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Practicing State */}
      {sessionState === "practicing" && currentQuestion && (
        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary">{categoryLabels[currentQuestion.category]}</Badge>
                  <Badge variant={
                    currentQuestion.difficulty === "easy" ? "secondary" :
                    currentQuestion.difficulty === "medium" ? "outline" : "destructive"
                  }>
                    {currentQuestion.difficulty}
                  </Badge>
                </div>
                <CardTitle className="text-xl leading-relaxed">{currentQuestion.question}</CardTitle>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsPaused(!isPaused)}
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isPaused && (
              <div className="mb-4 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg text-center">
                <p className="text-amber-600 font-medium">Session Paused</p>
                <p className="text-sm text-muted-foreground">Click play to continue</p>
              </div>
            )}
            
            <Textarea
              placeholder="Type your answer here... Be detailed and use the STAR method for behavioral questions."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              rows={8}
              className="mb-4 text-base"
              disabled={isPaused}
            />
            
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={() => setShowTips(!showTips)}
              >
                <Lightbulb className="h-4 w-4 mr-2" />
                {showTips ? "Hide Tips" : "Show Tips"}
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={resetSession}>
                  End Session
                </Button>
                <Button onClick={submitAnswer} disabled={!answer.trim() || answer.length < 20}>
                  Submit Answer
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            {answer.length < 20 && answer.length > 0 && (
              <p className="text-xs text-muted-foreground mt-2">
                Please write at least 20 characters for a meaningful answer.
              </p>
            )}

            {showTips && currentQuestion.tips && (
              <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-primary" />
                  Tips for this question
                </h4>
                <ul className="space-y-1">
                  {currentQuestion.tips.map((tip, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Reviewing State */}
      {sessionState === "reviewing" && currentQuestion && (
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-emerald-600">
              <CheckCircle className="h-5 w-5" />
              Answer Submitted
            </CardTitle>
            <CardDescription>Review the sample answer and compare with yours</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <h4 className="font-medium text-foreground mb-2">Question</h4>
              <p className="text-muted-foreground">{currentQuestion.question}</p>
            </div>

            <div className="mb-6">
              <h4 className="font-medium text-foreground mb-2">Your Answer</h4>
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-muted-foreground whitespace-pre-wrap">{answer}</p>
              </div>
            </div>

            {currentQuestion.sampleAnswer && (
              <div className="mb-6">
                <h4 className="font-medium text-foreground mb-2">Sample Answer</h4>
                <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                  <p className="text-muted-foreground">{currentQuestion.sampleAnswer}</p>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <Button onClick={nextQuestion} className="flex-1">
                {currentQuestionIndex + 1 >= totalQuestionsInSession ? "View Results" : "Next Question"}
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={resetSession}>
                <RotateCcw className="h-4 w-4 mr-2" />
                End Session
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Complete State */}
      {sessionState === "complete" && (
        <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-background">
          <CardContent className="p-8 text-center">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-500/5 flex items-center justify-center mx-auto mb-6">
              <Trophy className="h-10 w-10 text-amber-500" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Session Complete!</h2>
            
            <div className="my-8">
              <p className="text-6xl font-bold text-primary mb-2">{getOverallScore()}%</p>
              <p className={cn("text-lg font-medium", getScoreMessage(getOverallScore()).color)}>
                {getScoreMessage(getOverallScore()).message}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8 max-w-sm mx-auto">
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">{questionsAnswered}</p>
                <p className="text-xs text-muted-foreground">Questions</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">{formatTime(timeElapsed)}</p>
                <p className="text-xs text-muted-foreground">Time</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground capitalize">
                  {selectedCategory ? categoryLabels[selectedCategory].split(" ")[0] : "-"}
                </p>
                <p className="text-xs text-muted-foreground">Category</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={resetSession} className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Practice Again
              </Button>
              <Link href="/dashboard/interview">
                <Button variant="outline">
                  Back to Interview Prep
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
