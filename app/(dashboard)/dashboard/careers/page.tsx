"use client"

import { useState } from "react"
import Link from "next/link"

import {
  domains,
  searchCareers,
  getAISuggestions,
  type Career,
} from "@/lib/careers-data"

import {
  Search,
  Code,
  Palette,
  Shirt,
  ArrowRight,
  Briefcase,
  TrendingUp,
  IndianRupee,
  Sparkles,
} from "lucide-react"

const domainIcons: Record<string, React.ElementType> = {
  code: Code,
  palette: Palette,
  shirt: Shirt,
}

const domainColors: Record<
  string,
  {
    bg: string
    iconBg: string
    iconColor: string
    glow: string
  }
> = {
  engineering: {
    bg: "from-cyan-50 to-blue-50",
    iconBg: "bg-cyan-100",
    iconColor: "text-cyan-600",
    glow: "group-hover:shadow-cyan-200/50",
  },

  "arts-humanities": {
    bg: "from-rose-50 to-pink-50",
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
    glow: "group-hover:shadow-rose-200/50",
  },

  fashion: {
    bg: "from-amber-50 to-orange-50",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    glow: "group-hover:shadow-amber-200/50",
  },
}

export default function CareersPage() {

  const [searchQuery, setSearchQuery] = useState("")

  const [searchResults, setSearchResults] = useState<Career[]>([])

  const [showResults, setShowResults] = useState(false)

  const [aiSuggestions, setAiSuggestions] = useState<string[]>([])

  const handleSearch = (query: string) => {

    setSearchQuery(query)

    if (query.trim()) {

      const results = searchCareers(query)

      setSearchResults(results)

      setShowResults(true)

      if (results.length === 0) {

        setAiSuggestions(getAISuggestions(query))

      } else {

        setAiSuggestions([])
      }

    } else {

      setSearchResults([])

      setShowResults(false)

      setAiSuggestions([])
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    handleSearch(suggestion)
  }

  return (

    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">

      {/* HERO SECTION */}

      <section
        className="
          relative
          overflow-hidden
          rounded-[32px]
          bg-gradient-to-br
          from-indigo-600
          via-blue-600
          to-cyan-500
          p-8
          md:p-12
          text-white
          shadow-2xl
        "
      >

        {/* Background Glow */}

        <div className="absolute top-0 right-0 h-72 w-72 bg-white/10 blur-3xl rounded-full" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">

          {/* LEFT */}

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm backdrop-blur">

              <Sparkles className="h-4 w-4" />

              AI Powered Career Guidance

            </div>

            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold leading-tight">

              Explore Your
              <span className="block text-cyan-200">
                Dream Career
              </span>

            </h1>

            <p className="mt-6 text-lg text-indigo-100 leading-relaxed">

              Discover career paths, salary insights,
              required skills, interview preparation,
              and AI-powered guidance for your future journey.

            </p>

          </div>

          {/* RIGHT CARD */}

          <div
            className="
              bg-white/10
              border
              border-white/20
              backdrop-blur-xl
              rounded-3xl
              p-6
              w-full
              max-w-sm
              shadow-2xl
            "
          >

            <h3 className="text-2xl font-bold flex items-center gap-2">
              🚀 Trending Careers
            </h3>

            <p className="text-indigo-100 text-sm mt-2">
              Explore the fastest growing careers
            </p>

            <div className="space-y-4 mt-6">

              {[
                {
                  name: "AI Engineer",
                  id: "ai-engineer",
                  color: "from-violet-500 to-indigo-500",
                },

                {
                  name: "Cyber Security",
                  id: "cyber-security",
                  color: "from-red-500 to-orange-500",
                },

                {
                  name: "Cloud Engineer",
                  id: "cloud-engineer",
                  color: "from-cyan-500 to-blue-500",
                },

                {
                  name: "UI/UX Designer",
                  id: "ux-designer",
                  color: "from-pink-500 to-rose-500",
                },

              ].map((career) => (

                <Link
                  key={career.id}
                  href={`/dashboard/careers/${career.id}`}
                >

                  <div
                    className={`
                      group
                      flex
                      items-center
                      justify-between
                      rounded-2xl
                      px-5
                      py-4
                      bg-gradient-to-r
                      ${career.color}
                      hover:scale-[1.03]
                      transition-all
                      duration-300
                      shadow-lg
                      cursor-pointer
                    `}
                  >

                    <div>

                      <h4 className="font-semibold text-white">
                        {career.name}
                      </h4>

                      <p className="text-xs text-white/80 mt-1">
                        Explore roadmap & salary
                      </p>

                    </div>

                    <ArrowRight
                      className="
                        h-5
                        w-5
                        text-white
                        group-hover:translate-x-1
                        transition
                      "
                    />

                  </div>

                </Link>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* SEARCH */}

      <section className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6">

        {/* SEARCH CARD */}

        <div
          className="
            bg-white
            border
            border-gray-200
            rounded-3xl
            p-6
            shadow-lg
          "
        >

          <div className="relative">

            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search careers like AI Engineer..."
              className="
                w-full
                pl-12
                pr-4
                py-4
                rounded-2xl
                border
                border-gray-300
                focus:ring-4
                focus:ring-indigo-200
                focus:border-indigo-500
                outline-none
                text-lg
              "
            />

          </div>

          <div className="flex flex-wrap gap-3 mt-5">

            {[
              "Web Developer",
              "AI Engineer",
              "Data Science",
              "Cloud Engineer",
              "Marketing",
            ].map((tag) => (

              <button
                key={tag}
                onClick={() => handleSearch(tag)}
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-gray-100
                  hover:bg-indigo-100
                  hover:text-indigo-700
                  transition
                  text-sm
                  font-medium
                "
              >
                {tag}
              </button>

            ))}

          </div>

        </div>

        {/* SMART CARD */}

        <div
          className="
            bg-gradient-to-br
            from-gray-900
            to-black
            text-white
            rounded-3xl
            p-6
            shadow-xl
          "
        >

          <h2 className="text-2xl font-bold">
            Smart Suggestions
          </h2>

          <p className="text-gray-300 mt-3 leading-relaxed">
            Explore trending skills, AI suggestions,
            salary insights, and career roadmaps.
          </p>

          <div className="mt-6 space-y-3">

            <div className="bg-white/10 rounded-xl p-4">
              🔥 AI & Machine Learning
            </div>

            <div className="bg-white/10 rounded-xl p-4">
              ☁️ Cloud & DevOps
            </div>

            <div className="bg-white/10 rounded-xl p-4">
              🔐 Cyber Security
            </div>

          </div>

        </div>

      </section>

      {/* RESULTS */}

      {showResults ? (

        <section>

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-3xl font-bold">
              Search Results
            </h2>

            <span className="text-gray-500">
              {searchResults.length} careers found
            </span>

          </div>

          {searchResults.length > 0 ? (

            <div className="grid md:grid-cols-2 gap-6">

              {searchResults.map((career) => (
                <CareerCard key={career.id} career={career} />
              ))}

            </div>

          ) : (

            <div
              className="
                bg-white
                rounded-3xl
                border
                border-gray-200
                p-8
                text-center
                shadow-md
              "
            >

              <h3 className="text-2xl font-bold">
                No Results Found 😔
              </h3>

              <p className="text-gray-500 mt-2">
                Try these AI suggestions
              </p>

              <div className="flex flex-wrap justify-center gap-3 mt-6">

                {aiSuggestions.map((s) => (

                  <button
                    key={s}
                    onClick={() => handleSuggestionClick(s)}
                    className="
                      px-4
                      py-2
                      rounded-full
                      bg-indigo-100
                      text-indigo-700
                      hover:bg-indigo-200
                      transition
                    "
                  >
                    {s}
                  </button>

                ))}

              </div>

            </div>

          )}

        </section>

      ) : (

        <section className="space-y-6">

          <div className="flex items-center justify-between">

            <h2 className="text-3xl font-bold">
              Explore Domains
            </h2>

            <p className="text-gray-500">
              Choose your interest area
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {domains.map((domain) => {

              const Icon =
                domainIcons[domain.icon] || Briefcase

              const colors =
                domainColors[domain.id] ||
                domainColors.engineering

              return (

                <Link
                  key={domain.id}
                  href={`/dashboard/careers/domain/${domain.id}`}
                  className="group"
                >

                  <div
                    className={`
                      relative
                      overflow-hidden
                      rounded-[30px]
                      bg-white
                      border
                      border-gray-200
                      p-6
                      shadow-lg
                      hover:shadow-2xl
                      ${colors.glow}
                      hover:-translate-y-2
                      transition-all
                      duration-300
                    `}
                  >

                    <div
                      className={`
                        absolute
                        inset-0
                        opacity-0
                        group-hover:opacity-100
                        transition
                        duration-500
                        bg-gradient-to-br
                        ${colors.bg}
                      `}
                    />

                    <div className="relative z-10">

                      <div className="flex items-center justify-between">

                        <div
                          className={`
                            h-16
                            w-16
                            rounded-2xl
                            flex
                            items-center
                            justify-center
                            ${colors.iconBg}
                          `}
                        >

                          <Icon
                            className={`
                              h-8
                              w-8
                              ${colors.iconColor}
                            `}
                          />

                        </div>

                        <ArrowRight
                          className="
                            h-6
                            w-6
                            text-gray-400
                            group-hover:translate-x-1
                            transition
                          "
                        />

                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 mt-6">
                        {domain.name}
                      </h3>

                      <p className="text-gray-600 mt-3 leading-relaxed">
                        {domain.description}
                      </p>

                      <div className="mt-6 flex items-center justify-between">

                        <span
                          className="
                            px-4
                            py-2
                            rounded-full
                            bg-gray-100
                            text-sm
                            font-medium
                          "
                        >
                          {domain.careers.length} Careers
                        </span>

                        <span className="text-sm text-indigo-600 font-semibold">
                          Explore →
                        </span>

                      </div>

                    </div>

                  </div>

                </Link>

              )
            })}

          </div>

        </section>

      )}

    </div>
  )
}

/* CAREER CARD */

function CareerCard({ career }: { career: Career }) {

  return (

    <Link href={`/dashboard/careers/${career.id}`}>

      <div
        className="
          bg-white
          border
          border-gray-200
          rounded-3xl
          p-6
          shadow-md
          hover:shadow-2xl
          hover:-translate-y-1
          transition-all
          duration-300
          cursor-pointer
        "
      >

        <div className="flex justify-between items-start gap-4">

          <div>

            <h2 className="text-xl font-bold text-gray-900">
              {career.title}
            </h2>

            <p className="text-gray-500 text-sm mt-3">
              {career.description.slice(0, 120)}...
            </p>

          </div>

          <ArrowRight className="h-5 w-5 text-gray-400" />

        </div>

        <div className="flex flex-wrap gap-2 mt-5">

          {career.skills.slice(0, 4).map((s) => (

            <span
              key={s}
              className="
                text-xs
                bg-gray-100
                px-3
                py-1
                rounded-full
              "
            >
              {s}
            </span>

          ))}

        </div>

        <div className="flex justify-between items-center mt-6 text-sm text-gray-500">

          <div className="flex items-center gap-1">

            <IndianRupee className="h-4 w-4" />

            {career.salary.india}

          </div>

          <div className="flex items-center gap-1">

            <TrendingUp className="h-4 w-4" />

            {career.growth}

          </div>

        </div>

      </div>

    </Link>

  )
}