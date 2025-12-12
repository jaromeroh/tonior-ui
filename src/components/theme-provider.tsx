"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ReactNode } from "react"

interface ThemeProviderProps {
  children: ReactNode
  /**
   * Tema por defecto si no hay preferencia guardada
   * @default "system"
   */
  defaultTheme?: "light" | "dark" | "system"
  /**
   * Forzar un tema específico (ignora preferencia del usuario)
   */
  forcedTheme?: "light" | "dark"
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  forcedTheme,
}: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={defaultTheme}
      forcedTheme={forcedTheme}
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  )
}
