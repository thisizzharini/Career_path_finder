"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface User {
  id: string
  name: string
  email: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  showWelcomeBack: boolean
  setShowWelcomeBack: (show: boolean) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showWelcomeBack, setShowWelcomeBack] = useState(false)

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem("careerpath_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // For demo purposes, accept any valid email/password
    if (email && password.length >= 6) {
      const storedUsers = JSON.parse(localStorage.getItem("careerpath_users") || "[]")
      const existingUser = storedUsers.find((u: User & { password: string }) => u.email === email)
      
      if (existingUser) {
        const newUser = { id: existingUser.id, name: existingUser.name, email }
        setUser(newUser)
        localStorage.setItem("careerpath_user", JSON.stringify(newUser))
        setShowWelcomeBack(true)
        return true
      }
    }
    return false
  }

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (name && email && password.length >= 6) {
      const storedUsers = JSON.parse(localStorage.getItem("careerpath_users") || "[]")
      const existingUser = storedUsers.find((u: User) => u.email === email)
      
      if (existingUser) {
        return false // User already exists
      }
      
      const newUser = { id: crypto.randomUUID(), name, email, password }
      storedUsers.push(newUser)
      localStorage.setItem("careerpath_users", JSON.stringify(storedUsers))
      
      const sessionUser = { id: newUser.id, name, email }
      setUser(sessionUser)
      localStorage.setItem("careerpath_user", JSON.stringify(sessionUser))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("careerpath_user")
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, showWelcomeBack, setShowWelcomeBack }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
