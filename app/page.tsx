import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Compass, 
  Briefcase, 
  FileText, 
  Users, 
  MessageCircle,
  ArrowRight,
  CheckCircle,
  Target,
  TrendingUp,
  Sparkles
} from "lucide-react"

const features = [
  {
    title: "Career Exploration",
    description: "Discover career paths in Engineering, Arts, Fashion and more with detailed roadmaps",
    icon: Briefcase,
    href:"/dashboard/careers"
  },
  {
    title: "Interview Readiness",
    description: "Practice questions, interview preparation ,and readiness tracking to ace your interviews",
    icon: FileText,
    href:"/dashboard/interview"
  },
  {
    title: "Mentor Support",
    description: "Connect with industry experts for personalized career guidance",
    icon: Users,
    href:"/dashboard/mentors"
  },
  {
    title: "AI Career Assistant",
    description: "Get instant answers to your career questions with our AI chatbot",
    icon: MessageCircle,
  },
]

const benefits = [
  "Explore 10+ career paths with detailed roadmaps",
  "Practice with 20+ interview questions",

  "Track your interview readiness score",
  "Book sessions with expert mentors",
  "Get AI-powered career advice 24/7",
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-primary font-semibold text-xl">
            <Compass className="h-7 w-7" />
            <span>CareerPath</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            AI-Powered Career Guidance
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
            Discover Your Path to
            <span className="text-primary"> Career Success</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
            Explore careers, prepare for interviews, and connect with mentors. 
            Your journey to the perfect career starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto">
                Start Your Journey
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 border-y border-border bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "10+", label: "Career Paths" },
              { value: "20+", label: "Practice Questions" },
              { value: "3", label: "Industry Domains" },
              { value: "24/7", label: "AI Support" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              CareerPath provides comprehensive tools to help you explore, prepare, and achieve your career goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border/50 hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Your Career Journey, Simplified
              </h2>
              <p className="text-muted-foreground mb-8">
                {"Whether you're just starting out or looking to make a career change, CareerPath provides the guidance and tools you need."}
              </p>
              <ul className="space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-border/50 p-6 text-center">
                <Target className="h-8 w-8 text-chart-1 mx-auto mb-3" />
                <p className="font-semibold text-foreground">Goal Setting</p>
              </Card>
              <Card className="border-border/50 p-6 text-center">
                <TrendingUp className="h-8 w-8 text-chart-2 mx-auto mb-3" />
                <p className="font-semibold text-foreground">Track Progress</p>
              </Card>
              <Card className="border-border/50 p-6 text-center">
                <MessageCircle className="h-8 w-8 text-chart-3 mx-auto mb-3" />
                <p className="font-semibold text-foreground">AI Guidance</p>
              </Card>
              <Card className="border-border/50 p-6 text-center">
                <Users className="h-8 w-8 text-chart-4 mx-auto mb-3" />
                <p className="font-semibold text-foreground">Expert Mentors</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Start Your Career Journey?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have found their path with CareerPath. 
            Sign up today and take the first step towards your dream career.
          </p>
          <Link href="/signup">
            <Button size="lg">
              Get Started for Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <Compass className="h-5 w-5" />
            <span>CareerPath</span>
          </div>
          <p className="text-sm text-muted-foreground">
            2026 CareerPath. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
