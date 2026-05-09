"use client"

import Link from "next/link"
import { notFound } from "next/navigation"

import { domains } from "@/lib/careers-data"

import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  TrendingUp,
  IndianRupee,
} from "lucide-react"

const colors: Record<string, string> = {
  engineering: "from-cyan-500 to-blue-600",

  "arts-humanities":
    "from-pink-500 to-rose-500",

  fashion:
    "from-amber-500 to-orange-500",
}

export default function DomainPage({
  params,
}: {
  params: { id: string }
}) {

  const domain = domains.find(
    (d) => d.id === params.id
  )

  if (!domain) {
    notFound()
  }

  return (

    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* BACK BUTTON */}

      <Link
        href="/dashboard/careers"
        className="
          inline-flex
          items-center
          gap-2
          text-gray-600
          hover:text-black
          mb-8
        "
      >

        <ArrowLeft className="h-4 w-4" />

        Back to Careers

      </Link>

      {/* HERO SECTION */}

      <div
        className={`
          rounded-[32px]
          bg-gradient-to-r
          ${colors[domain.id]}
          p-10
          text-white
          shadow-2xl
        `}
      >

        <h1 className="text-5xl font-extrabold">
          {domain.name}
        </h1>

        <p className="mt-4 text-lg text-white/90 max-w-3xl">
          {domain.description}
        </p>

        <div className="
          mt-6
          inline-flex
          items-center
          gap-2
          bg-white/20
          px-4
          py-2
          rounded-full
        ">

          <Briefcase className="h-4 w-4" />

          {domain.careers.length} Career Paths

        </div>

      </div>

      {/* CAREERS */}

      <div className="grid md:grid-cols-2 gap-8 mt-10">

        {domain.careers.map((career) => (

          <Link
            key={career.id}
            href={`/dashboard/careers/${career.id}`}
          >

            <div
              className="
                bg-white
                border
                border-gray-200
                rounded-3xl
                p-6
                shadow-md
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-300
                cursor-pointer
              "
            >

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-2xl font-bold text-gray-900">
                    {career.title}
                  </h2>

                  <p className="text-gray-500 mt-3">
                    {career.description.slice(0, 120)}...
                  </p>

                </div>

                <ArrowRight className="h-5 w-5 text-gray-400" />

              </div>

              {/* SKILLS */}

              <div className="flex flex-wrap gap-2 mt-5">

                {career.skills
                  .slice(0, 4)
                  .map((skill) => (

                    <span
                      key={skill}
                      className="
                        px-3
                        py-1
                        rounded-full
                        bg-gray-100
                        text-sm
                      "
                    >
                      {skill}
                    </span>

                  ))}

              </div>

              {/* FOOTER */}

              <div className="
                flex
                justify-between
                items-center
                mt-6
                text-sm
                text-gray-500
              ">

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

        ))}

      </div>

    </div>
  )
}