"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Sun, Moon } from "lucide-react"
import { cn } from "../utils/cn"

interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Evitar hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    // Placeholder mientras se monta
    return (
      <button
        className={cn(
          "relative h-9 w-9 rounded-lg border border-border bg-surface",
          "flex items-center justify-center",
          "transition-colors hover:bg-card",
          className
        )}
        aria-label="Cambiar tema"
      >
        <div className="h-4 w-4" />
      </button>
    )
  }

  const isDark = theme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative h-9 w-9 rounded-lg border border-border bg-surface",
        "flex items-center justify-center",
        "transition-colors hover:bg-card hover:border-border-hover",
        className
      )}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
    >
      <Sun
        className={cn(
          "h-4 w-4 transition-all",
          isDark ? "rotate-0 scale-100" : "rotate-90 scale-0"
        )}
      />
      <Moon
        className={cn(
          "absolute h-4 w-4 transition-all",
          isDark ? "-rotate-90 scale-0" : "rotate-0 scale-100"
        )}
      />
    </button>
  )
}
