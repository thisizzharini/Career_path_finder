"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  ArrowLeft,
  Send,
  Bot,
  Sparkles,
  Briefcase,
  FileText,
  Users
} from "lucide-react"
import ReactMarkdown from "react-markdown"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

const suggestedQuestions = [
  "What skills do I need to become a web developer?",
  "How do I prepare for a technical interview?",
  "What career path should I choose if I like creativity?",
 
]

export default function ChatPage() {
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // 🔥 MAIN CHAT FUNCTION
  const sendMessage = async (text: string) => {
    if (!text.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    }

    setMessages((prev) => [...prev, userMessage])
    setIsTyping(true)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
        }),
      })

      const data = await res.json()

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message || "No response",
      }

      setMessages((prev) => [...prev, aiMessage])

    } catch (error) {
      console.error(error)

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "⚠️ Error connecting to AI",
        },
      ])
    }

    setIsTyping(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
    setInput("")
  }

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">

      {/* Header */}
      <div className="mb-4">
        <Link href="/dashboard">
          <Button variant="ghost" className="-ml-2 mb-2">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </Link>

        <div className="flex items-center gap-3">
          <Bot className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold">AI Assistant</h1>
        </div>
      </div>

      {/* Chat Box */}
      <Card className="flex-1 flex flex-col overflow-hidden rounded-3xl border border-border/50 bg-card/95 shadow-2xl">
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">

          {messages.length === 0 ? (
            <div className="text-center space-y-4 py-14">
              <Sparkles className="mx-auto h-10 w-10 text-primary" />
              <p className="text-lg font-semibold">Ask me anything 👇</p>

              <div className="grid gap-3">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="w-full rounded-2xl border border-border px-4 py-3 text-left text-sm text-foreground hover:bg-primary/10 transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`mb-4 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className="max-w-[86%]">
                  <div className="text-xs font-semibold mb-2 uppercase tracking-wide text-muted-foreground">
                    {msg.role === "user" ? "You" : "CareerPath AI"}
                  </div>
                  <div className={`rounded-3xl p-4 text-sm leading-6 ${msg.role === "user" ? "bg-primary text-primary-foreground shadow-sm" : "bg-slate-900 text-slate-100 shadow-inner"}`}>
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              </div>
            ))
          )}

          {isTyping && (
            <p className="text-sm text-muted-foreground">AI is thinking...</p>
          )}

          <div ref={messagesEndRef} />
        </CardContent>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-border bg-background/80 flex gap-3 items-center">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your career question..."
          />
          <Button type="submit" className="px-5 py-3">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </Card>
    </div>
  )
}