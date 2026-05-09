"use client"

import { useParams, useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText } from "lucide-react"

const mentors = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Senior Engineer",
    company: "Google",
    email: "sarahchengle26@gmail.com",
    bio: "10+ years experience in frontend and system design.",
    skills: ["Web Dev", "System Design"],
  },
  {
    id: "2",
    name: "Michael Rodriguez",
    role: "Engineering Manager",
    company: "Meta",
    email: "michael@gmail.com",
    bio: "Expert in interviews and leadership.",
    skills: ["Leadership", "Interviews"],
  },
]

export default function MentorDetail() {

  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()

  const id = Array.isArray(params.id)
    ? params.id[0]
    : params.id

  const mentor = mentors.find((m) => m.id === id)

  const [session, setSession] = useState("")
  const [message, setMessage] = useState("")
  const [resume, setResume] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  if (!mentor) {
    return (
      <div className="p-10 text-center">

        <h2 className="text-xl font-semibold">
          Mentor not found 😢
        </h2>

        <Button
          onClick={() => router.push("/dashboard/mentors/list")}
          className="mt-4"
        >
          Back to Mentors
        </Button>

      </div>
    )
  }

  const handleSend = async () => {

    if (!session || !message || !resume) {
      alert("Please fill all fields and upload resume")
      return
    }

    try {

      setLoading(true)

      const formData = new FormData()

      formData.append("to", mentor.email)
      formData.append("from", user?.email || "")
      formData.append("name", user?.name || "")
      formData.append("message", message)
      formData.append("session", session)
      formData.append("resume", resume)

      const res = await fetch("/api/send-mail", {
        method: "POST",
        body: formData,
      })

      const data = await res.json()

      if (data.success) {

        alert("✅ Mentor request sent successfully!")

        setMessage("")
        setSession("")
        setResume(null)

      } else {

        alert("❌ Failed to send email")
      }

    } catch (error) {

      console.error(error)

      alert("❌ Error sending request")

    } finally {

      setLoading(false)
    }
  }

  return (

    <div className="max-w-3xl mx-auto px-4 py-10">

      {/* Back Button */}
      <button
        onClick={() => router.push("/dashboard/mentors/list")}
        className="mb-6 text-sm font-medium text-primary"
      >
        ← Back to mentors
      </button>

      {/* Mentor Profile */}
      <div className="p-8 border border-border/50 rounded-3xl bg-card shadow-xl mb-8">

        <h1 className="text-4xl font-bold">
          {mentor.name}
        </h1>

        <p className="text-muted-foreground mt-2">
          {mentor.role} at {mentor.company}
        </p>

        <p className="mt-4 leading-relaxed">
          {mentor.bio}
        </p>

        <div className="flex gap-2 flex-wrap mt-5">

          {mentor.skills.map((skill) => (

            <Badge key={skill}>
              {skill}
            </Badge>

          ))}

        </div>

      </div>

      {/* Booking Section */}
      <div className="border rounded-3xl p-8 shadow-lg bg-card">

        <h2 className="text-2xl font-bold mb-6">
          Book Mentor Session
        </h2>

        {/* Email Details */}
        <div className="space-y-2 mb-6">

          <p className="text-sm">
            <strong>From:</strong> {user?.email}
          </p>

          <p className="text-sm">
            <strong>To:</strong> {mentor.email}
          </p>

        </div>

        {/* Session Selection */}
        <div className="mb-6">

          <p className="font-semibold mb-3">
            Select Session
          </p>

          <div className="flex flex-wrap gap-3">

            {["Video Call", "Voice Call", "Chat"].map((type) => (

              <button
                type="button"
                key={type}
                onClick={() => setSession(type)}
                className={`px-6 py-3 rounded-2xl border font-medium transition-all duration-300 cursor-pointer ${
                  session === type
                    ? "bg-blue-600 text-white border-blue-600 shadow-lg scale-105"
                    : "bg-white text-black border-gray-300 hover:bg-gray-100"
                }`}
              >
                {type}
              </button>

            ))}

          </div>

          {session && (

            <p className="text-sm text-green-600 mt-3">
              Selected: {session}
            </p>

          )}

        </div>

        {/* Resume Upload */}
        <div className="mb-6">

          <p className="font-semibold mb-3">
            Upload Resume
          </p>

          <label className="border-2 border-dashed border-gray-300 rounded-3xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition">

            <Upload className="h-10 w-10 text-gray-500 mb-3" />

            <p className="font-medium">
              Click to upload resume
            </p>

            <p className="text-sm text-gray-500">
              PDF only
            </p>

            <input
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={(e) => {

                if (e.target.files?.[0]) {

                  setResume(e.target.files[0])
                }
              }}
            />

          </label>

          {resume && (

            <div className="flex items-center gap-2 mt-3 text-green-600">

              <FileText className="h-4 w-4" />

              <span className="text-sm">
                {resume.name}
              </span>

            </div>

          )}

        </div>

        {/* Message */}
        <div className="mb-6">

          <p className="font-semibold mb-3">
            Message
          </p>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Explain what guidance you need..."
            className="w-full min-h-[160px] rounded-3xl border border-border p-5 bg-background"
          />

        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSend}
          className="w-full h-12 text-base"
          disabled={loading}
        >
          {loading
            ? "Sending..."
            : "Send Mentor Request 🚀"}
        </Button>

      </div>

    </div>
  )
}