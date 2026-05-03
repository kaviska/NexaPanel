import React from 'react'
import {
  Box,
  Typography,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
  Button,
} from '@mui/material'
import { Edit, Delete, PersonAdd } from '@mui/icons-material'

const users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active', joined: 'Jan 12, 2025' },
  { id: 2, name: 'Bob Martinez', email: 'bob@example.com', role: 'Editor', status: 'Active', joined: 'Feb 3, 2025' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'Inactive', joined: 'Mar 18, 2025' },
  { id: 4, name: 'David Lee', email: 'david@example.com', role: 'Editor', status: 'Active', joined: 'Apr 1, 2025' },
  { id: 5, name: 'Emma Davis', email: 'emma@example.com', role: 'Admin', status: 'Active', joined: 'Apr 22, 2025' },
  { id: 6, name: 'Frank Chen', email: 'frank@example.com', role: 'Viewer', status: 'Inactive', joined: 'May 1, 2025' },
]

const initials = (name: string) =>
  name.split(' ').map((n) => n[0]).join('')

const avatarColors = ['#6366f1', '#0ea5e9', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899']

const headerCellSx = {
  fontWeight: 700,
  fontSize: 12,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.06em',
  color: 'text.secondary',
}

const UsersPage: React.FC = () => (
  <Box>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Users
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage your team members and their roles.
        </Typography>
      </Box>
      <Button variant="contained" startIcon={<PersonAdd />} disableElevation>
        Add User
      </Button>
    </Box>

    <Card>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={headerCellSx}>User</TableCell>
              <TableCell sx={headerCellSx}>Role</TableCell>
              <TableCell sx={headerCellSx}>Status</TableCell>
              <TableCell sx={headerCellSx}>Joined</TableCell>
              <TableCell align="right" sx={headerCellSx}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user, i) => (
              <TableRow key={user.id} hover>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar
                      sx={{
                        width: 36,
                        height: 36,
                        fontSize: 12,
                        fontWeight: 700,
                        bgcolor: avatarColors[i % avatarColors.length],
                      }}
                    >
                      {initials(user.name)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {user.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {user.email}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{user.role}</Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={user.status}
                    size="small"
                    color={user.status === 'Active' ? 'success' : 'default'}
                    sx={{ fontWeight: 600, fontSize: 12 }}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {user.joined}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Edit">
                    <IconButton size="small">
                      <Edit sx={{ fontSize: 17 }} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton size="small" sx={{ color: 'error.main' }}>
                      <Delete sx={{ fontSize: 17 }} />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  </Box>
)

export default UsersPage
