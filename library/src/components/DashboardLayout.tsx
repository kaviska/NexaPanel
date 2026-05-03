import React, { useState, useMemo } from 'react'
import { Box, Toolbar, ThemeProvider, CssBaseline } from '@mui/material'
import { DashboardLayoutProps, NavSection, ThemeMode } from '../types'
import { LayoutContext } from '../hooks/useLayout'
import { createNexaTheme } from '../theme'
import { Sidebar } from './Sidebar/Sidebar'
import { Topbar } from './Topbar/Topbar'

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  navItems,
  navSections: navSectionsProp,
  logo,
  logoCollapsed,
  sidebarFooter,
  topbarContent,
  topbarTitle,
  defaultThemeMode = 'light',
  themeMode: themeModeControlled,
  onThemeModeChange,
  sidebarWidth = 260,
  sidebarMiniWidth = 68,
  linkComponent,
  activePath,
  showThemeToggle = true,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarMini, setSidebarMini] = useState(false)
  const [themeModeInternal, setThemeModeInternal] = useState<ThemeMode>(defaultThemeMode)

  const themeMode = themeModeControlled ?? themeModeInternal

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeInternal(mode)
    onThemeModeChange?.(mode)
  }

  const theme = useMemo(() => createNexaTheme(themeMode), [themeMode])

  // Accept either navItems (flat) or navSections (grouped); normalize to sections
  const navSections: NavSection[] = useMemo(() => {
    if (navSectionsProp?.length) return navSectionsProp
    if (navItems?.length) return [{ id: '_default', items: navItems }]
    return []
  }, [navSectionsProp, navItems])

  return (
    <LayoutContext.Provider
      value={{
        sidebarOpen,
        setSidebarOpen,
        sidebarMini,
        setSidebarMini,
        themeMode,
        setThemeMode,
        sidebarWidth,
        sidebarMiniWidth,
      }}
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
          <Sidebar
            navSections={navSections}
            logo={logo}
            logoCollapsed={logoCollapsed}
            footer={sidebarFooter}
            linkComponent={linkComponent}
            activePath={activePath}
          />

          <Box
            component="main"
            sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}
          >
            <Topbar title={topbarTitle} content={topbarContent} showThemeToggle={showThemeToggle} />
            {/* Spacer that matches the AppBar height */}
            <Toolbar sx={{ minHeight: { xs: '56px !important', sm: '64px !important' } }} />
            <Box sx={{ flex: 1, p: { xs: 2, sm: 3 } }}>{children}</Box>
          </Box>
        </Box>
      </ThemeProvider>
    </LayoutContext.Provider>
  )
}
