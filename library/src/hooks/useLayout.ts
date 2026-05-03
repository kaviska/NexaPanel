import { createContext, useContext } from 'react'
import { ThemeMode } from '../types'

export interface LayoutContextValue {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  sidebarMini: boolean
  setSidebarMini: (mini: boolean) => void
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
  sidebarWidth: number
  sidebarMiniWidth: number
}

export const LayoutContext = createContext<LayoutContextValue | null>(null)

export const useLayout = (): LayoutContextValue => {
  const ctx = useContext(LayoutContext)
  if (!ctx) throw new Error('useLayout must be called inside <DashboardLayout>')
  return ctx
}
