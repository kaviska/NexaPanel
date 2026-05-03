import React from 'react'
import { Box, Typography } from '@mui/material'

export const Logo: React.FC = () => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
    <Box
      sx={{
        width: 32,
        height: 32,
        borderRadius: 2,
        background: 'linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: 15, lineHeight: 1 }}>N</Typography>
    </Box>
    <Typography variant="subtitle1" sx={{ fontWeight: 800, letterSpacing: '-0.02em' }}>
      NexaPanel
    </Typography>
  </Box>
)

export const LogoCollapsed: React.FC = () => (
  <Box
    sx={{
      width: 32,
      height: 32,
      borderRadius: 2,
      background: 'linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: 15, lineHeight: 1 }}>N</Typography>
  </Box>
)
