import { ReactNode, ElementType } from 'react'

export interface NavItem {
  id: string
  label: string
  icon?: ReactNode
  href?: string
  onClick?: () => void
  children?: NavItem[]
  badge?: string | number
  badgeColor?: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'
  disabled?: boolean
}

export interface NavSection {
  id: string
  title?: string
  items: NavItem[]
}

export type ThemeMode = 'light' | 'dark'

export interface DashboardLayoutProps {
  /** Page content rendered in the main area */
  children: ReactNode

  /** Flat list of nav items (single unnamed section) */
  navItems?: NavItem[]

  /** Grouped nav sections with optional titles */
  navSections?: NavSection[]

  /** Logo shown in sidebar when expanded */
  logo?: ReactNode

  /** Logo shown in sidebar when collapsed to mini mode */
  logoCollapsed?: ReactNode

  /** Content rendered at the bottom of the sidebar */
  sidebarFooter?: ReactNode

  /** Content rendered on the right side of the topbar (notifications, user menu, etc.) */
  topbarContent?: ReactNode

  /** Text title shown in topbar */
  topbarTitle?: string

  /** Initial theme mode (uncontrolled) — default: 'light' */
  defaultThemeMode?: ThemeMode

  /** Controlled theme mode — takes over from defaultThemeMode */
  themeMode?: ThemeMode

  /** Called when the user clicks the theme toggle button */
  onThemeModeChange?: (mode: ThemeMode) => void

  /** Sidebar width in px when expanded — default: 260 */
  sidebarWidth?: number

  /** Sidebar width in px when in mini (icon-only) mode — default: 68 */
  sidebarMiniWidth?: number

  /**
   * Custom link component for nav item routing.
   * - React Router: pass `Link` from `react-router-dom` (uses `to` prop)
   * - Inertia.js:   wrap it — `({ to, ...p }) => <InertiaLink href={to} {...p} />`
   * - Default:      native `<a>` with `href`
   */
  linkComponent?: ElementType

  /**
   * Currently active path used to highlight nav items.
   * Auto-detected from `window.location.pathname` when not provided.
   */
  activePath?: string

  /** Show the dark/light theme toggle button in topbar — default: true */
  showThemeToggle?: boolean
}
