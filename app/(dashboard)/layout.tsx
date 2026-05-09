"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import {
  Compass,
  LayoutDashboard,
  Briefcase,
  FileText,
  Users,
  MessageCircle,
  LogOut,
  Menu,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/careers", label: "Career Exploration", icon: Briefcase },
  { href: "/dashboard/interview", label: "Interview Readiness", icon: FileText },
  { href: "/dashboard/mentors", label: "Mentor Support", icon: Users },
]

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Compass className="animate-spin h-8 w-8 text-primary" />
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="flex min-h-screen bg-background">

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:static z-50 h-full w-64 bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white flex flex-col transition-transform duration-200",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <Compass className="h-6 w-6 text-cyan-400" />
          <span className="ml-2 font-semibold text-lg">CareerPath</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-6 space-y-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href))

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-2 rounded-lg transition-all",
                  isActive
                    ? "bg-cyan-500 text-white shadow-md"
                    : "text-gray-300 hover:bg-white/10"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-white/10">
          <div className="mb-3">
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-gray-400">{user.email}</p>
          </div>

          <Button
            variant="ghost"
            className="w-full justify-start text-red-400 hover:bg-red-500/10"
            onClick={() => {
              logout()
              router.push("/login")
            }}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1">

        {/* Top bar */}
        <header className="h-16 flex items-center justify-between px-4 border-b bg-white/80 backdrop-blur sticky top-0 z-40">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X /> : <Menu />}
          </Button>

          <h1 className="font-semibold text-lg">
            {navItems.find((n) => pathname.startsWith(n.href))?.label || "Dashboard"}
          </h1>

          <div className="text-sm text-muted-foreground">
            👋 Hi, {user.name}
          </div>
        </header>

        {/* Page content */}
        <main className="p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <DashboardContent>{children}</DashboardContent>
    </AuthProvider>
  )
}