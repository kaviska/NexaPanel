import React, { useState } from 'react'
import {
  Avatar,
  Box,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  Tooltip,
  Badge,
} from '@mui/material'
import { Notifications, Logout, AccountCircle, ManageAccounts } from '@mui/icons-material'

export const UserMenu: React.FC = () => {
  const [anchor, setAnchor] = useState<null | HTMLElement>(null)

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <Tooltip title="Notifications">
        <IconButton size="small" sx={{ color: 'text.secondary' }}>
          <Badge badgeContent={4} color="error">
            <Notifications sx={{ fontSize: 20 }} />
          </Badge>
        </IconButton>
      </Tooltip>

      <Tooltip title="Account">
        <IconButton size="small" onClick={(e) => setAnchor(e.currentTarget)} sx={{ ml: 0.5 }}>
          <Avatar
            sx={{
              width: 32,
              height: 32,
              background: 'linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)',
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            KD
          </Avatar>
        </IconButton>
      </Tooltip>

      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        PaperProps={{ sx: { mt: 1, minWidth: 200 } }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            Kaviska Dev
          </Typography>
          <Typography variant="caption" color="text.secondary">
            kaviska525@gmail.com
          </Typography>
        </Box>
        <Divider />
        <MenuItem onClick={() => setAnchor(null)} sx={{ gap: 1.5, fontSize: 14 }}>
          <AccountCircle sx={{ fontSize: 18, color: 'text.secondary' }} /> Profile
        </MenuItem>
        <MenuItem onClick={() => setAnchor(null)} sx={{ gap: 1.5, fontSize: 14 }}>
          <ManageAccounts sx={{ fontSize: 18, color: 'text.secondary' }} /> Account settings
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => setAnchor(null)} sx={{ gap: 1.5, fontSize: 14, color: 'error.main' }}>
          <Logout sx={{ fontSize: 18 }} /> Sign out
        </MenuItem>
      </Menu>
    </Box>
  )
}
