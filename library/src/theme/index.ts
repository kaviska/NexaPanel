import { createTheme, PaletteMode, Theme } from '@mui/material'

export const SIDEBAR_BG: Record<PaletteMode, string> = {
  dark: '#111827',
  light: '#ffffff',
}

export const createNexaTheme = (mode: PaletteMode): Theme =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: '#6366f1',
        light: '#818cf8',
        dark: '#4f46e5',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#0ea5e9',
        light: '#38bdf8',
        dark: '#0284c7',
      },
      ...(mode === 'dark'
        ? {
            background: { default: '#0f172a', paper: '#1e293b' },
            text: { primary: '#f1f5f9', secondary: '#94a3b8' },
            divider: 'rgba(255,255,255,0.07)',
          }
        : {
            background: { default: '#f1f5f9', paper: '#ffffff' },
            text: { primary: '#1e293b', secondary: '#64748b' },
            divider: 'rgba(0,0,0,0.07)',
          }),
    },
    typography: {
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      h1: { fontWeight: 700, letterSpacing: '-0.025em' },
      h2: { fontWeight: 700, letterSpacing: '-0.02em' },
      h3: { fontWeight: 600, letterSpacing: '-0.015em' },
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
    },
    shape: { borderRadius: 10 },
    components: {
      MuiCssBaseline: {
        styleOverrides: `
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        `,
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            background: mode === 'dark' ? SIDEBAR_BG.dark : SIDEBAR_BG.light,
            borderRight: 'none',
            boxShadow:
              mode === 'dark'
                ? '1px 0 0 rgba(255,255,255,0.05)'
                : '1px 0 0 rgba(0,0,0,0.06)',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: mode === 'dark' ? '#1e293b' : '#ffffff',
            boxShadow:
              mode === 'dark'
                ? '0 1px 0 rgba(255,255,255,0.05)'
                : '0 1px 0 rgba(0,0,0,0.07)',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { textTransform: 'none', fontWeight: 600, borderRadius: 8 },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            boxShadow:
              mode === 'dark'
                ? '0 1px 3px rgba(0,0,0,0.5)'
                : '0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)',
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            '&.Mui-selected': {
              backgroundColor:
                mode === 'dark' ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.09)',
              '&:hover': {
                backgroundColor:
                  mode === 'dark' ? 'rgba(99,102,241,0.22)' : 'rgba(99,102,241,0.14)',
              },
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: { root: { fontWeight: 600 } },
      },
    },
  })
