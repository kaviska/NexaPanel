import React from 'react'
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Tooltip,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import { Menu as MenuIcon, LightMode, DarkMode } from '@mui/icons-material'
import { useLayout } from '../../hooks/useLayout'

interface Props {
  title?: string
  content?: React.ReactNode
  showThemeToggle?: boolean
}

export const Topbar: React.FC<Props> = ({ title, content, showThemeToggle }) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const { setSidebarOpen, themeMode, setThemeMode, sidebarWidth, sidebarMiniWidth, sidebarMini } =
    useLayout()

  const offset = isMobile ? 0 : sidebarMini ? sidebarMiniWidth : sidebarWidth

  return (
    <AppBar
      position="fixed"
      color="default"
      elevation={0}
      sx={{
        width: { md: `calc(100% - ${offset}px)` },
        ml: { md: `${offset}px` },
        transition: theme.transitions.create(['width', 'margin-left'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
        zIndex: theme.zIndex.drawer - 1,
      }}
    >
      <Toolbar sx={{ gap: 1, minHeight: { xs: 56, sm: 64 } }}>
        {isMobile && (
          <IconButton edge="start" onClick={() => setSidebarOpen(true)} sx={{ color: 'text.primary' }}>
            <MenuIcon />
          </IconButton>
        )}

        {title && (
          <Typography
            variant="subtitle1"
            noWrap
            sx={{ fontWeight: 600, color: 'text.primary', display: { xs: 'none', sm: 'block' } }}
          >
            {title}
          </Typography>
        )}

        <Box sx={{ flex: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          {showThemeToggle && (
            <Tooltip title={themeMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              <IconButton
                size="small"
                onClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
                sx={{ color: 'text.secondary' }}
              >
                {themeMode === 'dark' ? (
                  <LightMode sx={{ fontSize: 19 }} />
                ) : (
                  <DarkMode sx={{ fontSize: 19 }} />
                )}
              </IconButton>
            </Tooltip>
          )}
          {content}
        </Box>
      </Toolbar>
    </AppBar>
  )
}
