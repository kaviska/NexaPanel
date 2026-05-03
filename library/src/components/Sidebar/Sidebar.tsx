import React, { ElementType } from 'react'
import {
  Box,
  Drawer,
  List,
  Typography,
  Divider,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import { ChevronLeft, ChevronRight } from '@mui/icons-material'
import { NavSection } from '../../types'
import { SidebarNavItem } from './SidebarNavItem'
import { useLayout } from '../../hooks/useLayout'

interface Props {
  navSections: NavSection[]
  logo?: React.ReactNode
  logoCollapsed?: React.ReactNode
  footer?: React.ReactNode
  linkComponent?: ElementType
  activePath?: string
}

export const Sidebar: React.FC<Props> = ({
  navSections,
  logo,
  logoCollapsed,
  footer,
  linkComponent,
  activePath,
}) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const { sidebarOpen, setSidebarOpen, sidebarMini, setSidebarMini, sidebarWidth, sidebarMiniWidth } =
    useLayout()

  const mini = !isMobile && sidebarMini
  const drawerWidth = mini ? sidebarMiniWidth : sidebarWidth

  const content = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header / Logo */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: mini ? 'center' : 'space-between',
          px: mini ? 1 : 2.5,
          minHeight: 64,
          borderBottom: `1px solid ${theme.palette.divider}`,
          flexShrink: 0,
        }}
      >
        <Box sx={{ display: mini ? 'none' : 'block' }}>
          {logo ?? (
            <Typography
              variant="h6"
              color="primary"
              sx={{ fontWeight: 800 }}
            >
              NexaPanel
            </Typography>
          )}
        </Box>
        <Box sx={{ display: mini ? 'block' : 'none' }}>
          {logoCollapsed ?? (
            <Typography
              variant="h6"
              color="primary"
              sx={{ fontWeight: 800, fontSize: 20 }}
            >
              N
            </Typography>
          )}
        </Box>

        {/* Mini toggle — desktop only */}
        {!isMobile && (
          <IconButton
            size="small"
            onClick={() => setSidebarMini(!sidebarMini)}
            sx={{
              color: 'text.secondary',
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
              '&:hover': {
                bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.09)',
              },
              ml: mini ? 0 : 1,
              width: 28,
              height: 28,
              flexShrink: 0,
            }}
          >
            {sidebarMini ? (
              <ChevronRight sx={{ fontSize: 16 }} />
            ) : (
              <ChevronLeft sx={{ fontSize: 16 }} />
            )}
          </IconButton>
        )}
      </Box>

      {/* Navigation */}
      <Box sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', py: 1.5, px: 1 }}>
        {navSections.map((section, idx) => (
          <Box key={section.id} sx={{ mb: 0.5 }}>
            {/* Section title — hidden in mini mode */}
            {section.title && !mini && (
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  px: 1.5,
                  pb: 0.5,
                  pt: idx > 0 ? 2 : 0.5,
                  fontWeight: 700,
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'text.secondary',
                  opacity: 0.65,
                }}
              >
                {section.title}
              </Typography>
            )}
            {/* Divider between sections in mini mode */}
            {section.title && mini && idx > 0 && <Divider sx={{ my: 1 }} />}
            <List disablePadding>
              {section.items.map((item) => (
                <SidebarNavItem
                  key={item.id}
                  item={item}
                  mini={mini}
                  activePath={activePath}
                  linkComponent={linkComponent}
                />
              ))}
            </List>
          </Box>
        ))}
      </Box>

      {/* Footer slot */}
      {footer && (
        <Box
          sx={{
            flexShrink: 0,
            borderTop: `1px solid ${theme.palette.divider}`,
            p: mini ? 1 : 2,
          }}
        >
          {footer}
        </Box>
      )}
    </Box>
  )

  const sharedPaperSx = { width: drawerWidth, boxSizing: 'border-box' as const }

  return (
    <>
      {/* Mobile — temporary */}
      <Drawer
        variant="temporary"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { ...sharedPaperSx, width: sidebarWidth },
        }}
      >
        {content}
      </Drawer>

      {/* Desktop — permanent with smooth width transition */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: 'none', md: 'block' },
          width: drawerWidth,
          flexShrink: 0,
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          '& .MuiDrawer-paper': {
            ...sharedPaperSx,
            overflowX: 'hidden',
            transition: theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          },
        }}
      >
        {content}
      </Drawer>
    </>
  )
}
