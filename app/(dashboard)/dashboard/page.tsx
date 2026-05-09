"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Briefcase, 
  FileText, 
  Users, 
  ArrowRight,
  Sparkles,
  Crown,
  Target,
  MessageSquare
} from "lucide-react"

const features = [
  {
    title: "Career Exploration",
    description: "Discover 30+ career paths in Engineering, Arts & Humanities, and Fashion with detailed roadmaps",
    icon: Briefcase,
    href: "/dashboard/careers",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-600",
  },
  {
    title: "Interview Readiness",
    description: "Practice 40+ interview questions, and track your preparation progress",
    icon: FileText,
    href: "/dashboard/interview",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
  },
  {
    title: "Mentor Support",
    description: "Connect with industry experts from Google, Meta, and more for personalized guidance",
    icon: Users,
    href: "/dashboard/mentors",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600",
    
  },
]

const quickActions = [
  { label: "Explore Careers", href: "/dashboard/careers", icon: Target },
  { label: "AI Career Chat", href: "/dashboard/chat", icon: MessageSquare },
  { label: "Interview Prep", href: "/dashboard/interview", icon: FileText },
]

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="max-w-6xl mx-auto">

      {/* Welcome Section */}
      <div className="mb-8 relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-background border border-border/50 p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary">Welcome back</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Hello, {user?.name?.split(" ")[0] || "there"}!
          </h1>

          <p className="text-muted-foreground max-w-xl">
            Ready to take the next step in your career journey? Explore opportunities, prepare for interviews, and connect with mentors.
          </p>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-3 mt-6">
            {quickActions.map((action) => (
              <Link key={action.href} href={action.href}>
                <Button variant="secondary" className="gap-2">
                  <action.icon className="h-4 w-4" />
                  {action.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Feature Cards */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-foreground mb-4">Start Your Journey</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            
            <Link key={feature.title} href={feature.href} className="block group">
              
              <Card className="h-full border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                
                <CardHeader>
                  <div className={`h-14 w-14 rounded-xl ${feature.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`h-7 w-7 ${feature.iconColor}`} />
                  </div>

                  <CardTitle className="flex items-center gap-2 text-xl">
                    {feature.title}

                    
                  </CardTitle>

                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="w-full flex justify-between items-center text-sm text-primary font-medium">
                    Get Started
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>

              </Card>

            </Link>

          ))}
        </div>
      </div>

      {/* AI Assistant */}
      <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-background overflow-hidden relative">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />

        <CardHeader className="relative">
          <div className="flex items-start justify-between">
            
            <div>
              <CardTitle className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="h-5 w-5 text-primary" />
                </div>
                AI Career Assistant
              </CardTitle>

              <CardDescription className="mt-2">
                Get instant answers about careers, skills, interview tips, and personalized guidance
              </CardDescription>
            </div>

            <Link href="/dashboard/chat">
              <Button>
                Start Chat
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>

          </div>
        </CardHeader>

        <CardContent className="relative">
          <div className="flex flex-wrap gap-2">
            {[
              "What skills do I need for web development?",
              "How to prepare for tech interviews?",
              "Best career for creative people?",
            ].map((question) => (
              <Link key={question} href="/dashboard/chat">
                <Button variant="outline" size="sm" className="text-xs">
                  {question}
                </Button>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

    </div>
  )
}