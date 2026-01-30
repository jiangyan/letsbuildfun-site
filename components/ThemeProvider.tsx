'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type ThemeName = 'ocean' | 'violet' | 'ember' | 'arctic' | 'rose' | 'forest'

export interface ThemeInfo {
  name: ThemeName
  label: string
  description: string
  colors: {
    primary: string
    accent: string
    secondary: string
  }
}

export const themes: ThemeInfo[] = [
  {
    name: 'ocean',
    label: 'Ocean Teal',
    description: 'Current default — calm, professional, tech-forward',
    colors: { primary: '#1F3440', accent: '#25BDB0', secondary: '#EDBF43' }
  },
  {
    name: 'violet',
    label: 'Midnight Violet',
    description: 'Deep purple vibes — creative, luxurious, innovative',
    colors: { primary: '#1a1625', accent: '#a855f7', secondary: '#f472b6' }
  },
  {
    name: 'ember',
    label: 'Ember Orange',
    description: 'Warm and energetic — bold, confident, dynamic',
    colors: { primary: '#1c1412', accent: '#f97316', secondary: '#fbbf24' }
  },
  {
    name: 'arctic',
    label: 'Arctic Blue',
    description: 'Cool and trustworthy — corporate, reliable, clean',
    colors: { primary: '#0f172a', accent: '#3b82f6', secondary: '#06b6d4' }
  },
  {
    name: 'rose',
    label: 'Rose Gold',
    description: 'Elegant and modern — premium, sophisticated, refined',
    colors: { primary: '#1f1518', accent: '#f43f5e', secondary: '#d4a574' }
  },
  {
    name: 'forest',
    label: 'Forest Green',
    description: 'Natural and fresh — sustainable, growth, organic',
    colors: { primary: '#14231a', accent: '#22c55e', secondary: '#84cc16' }
  },
]

interface ThemeContextType {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
  themeInfo: ThemeInfo
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeName>('ocean')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Load saved theme from localStorage (dev tool persistence)
    const saved = localStorage.getItem('dev-theme') as ThemeName | null
    if (saved && themes.find(t => t.name === saved)) {
      setTheme(saved)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute('data-theme', theme)
      localStorage.setItem('dev-theme', theme)
    }
  }, [theme, mounted])

  const themeInfo = themes.find(t => t.name === theme) || themes[0]

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeInfo }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
