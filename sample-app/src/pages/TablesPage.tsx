import React, { useState } from 'react'
import {
  Box,
  Typography,
  Card,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
  Button,
  Stack,
  Divider,
} from '@mui/material'
import { Edit, Delete, FileDownload, Add } from '@mui/icons-material'
import { DataTable, SimpleTable } from '@nexapanel'
import type { TableColumn } from '@nexapanel'

// ── Shared data ───────────────────────────────────────────────────────────────

interface User {
  id: number
  name: string
  email: string
  role: 'Admin' | 'Editor' | 'Viewer'
  status: 'Active' | 'Inactive'
  joined: string
  orders: number
}

const USERS: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active', joined: '2025-01-12', orders: 42 },
  { id: 2, name: 'Bob Martinez', email: 'bob@example.com', role: 'Editor', status: 'Active', joined: '2025-02-03', orders: 18 },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'Inactive', joined: '2025-03-18', orders: 7 },
  { id: 4, name: 'David Lee', email: 'david@example.com', role: 'Editor', status: 'Active', joined: '2025-04-01', orders: 31 },
  { id: 5, name: 'Emma Davis', email: 'emma@example.com', role: 'Admin', status: 'Active', joined: '2025-04-22', orders: 56 },
  { id: 6, name: 'Frank Chen', email: 'frank@example.com', role: 'Viewer', status: 'Inactive', joined: '2025-05-01', orders: 3 },
  { id: 7, name: 'Grace Kim', email: 'grace@example.com', role: 'Editor', status: 'Active', joined: '2025-05-10', orders: 22 },
  { id: 8, name: 'Henry Park', email: 'henry@example.com', role: 'Viewer', status: 'Active', joined: '2025-05-15', orders: 9 },
  { id: 9, name: 'Isla Brown', email: 'isla@example.com', role: 'Editor', status: 'Inactive', joined: '2025-05-18', orders: 14 },
  { id: 10, name: 'James Wilson', email: 'james@example.com', role: 'Admin', status: 'Active', joined: '2025-05-20', orders: 67 },
  { id: 11, name: 'Karen Taylor', email: 'karen@example.com', role: 'Viewer', status: 'Active', joined: '2025-05-21', orders: 5 },
  { id: 12, name: 'Liam Harris', email: 'liam@example.com', role: 'Editor', status: 'Active', joined: '2025-05-22', orders: 29 },
]

const AVATAR_COLORS = ['#6366f1', '#0ea5e9', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899']

function UserAvatar({ name, index }: { name: string; index: number }) {
  const initials = name.split(' ').map((n) => n[0]).join('')
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <Avatar
        sx={{
          width: 32,
          height: 32,
          fontSize: 12,
          fontWeight: 700,
          bgcolor: AVATAR_COLORS[index % AVATAR_COLORS.length],
        }}
      >
        {initials}
      </Avatar>
      <Typography variant="body2" sx={{ fontWeight: 500 }}>
        {name}
      </Typography>
    </Box>
  )
}

// ── DataTable demo columns ────────────────────────────────────────────────────

const dataTableColumns: TableColumn<User>[] = [
  {
    id: 'name',
    header: 'User',
    sortable: true,
    minWidth: 180,
    cell: (row, i) => <UserAvatar name={row.name} index={i} />,
    sortAccessor: (row) => row.name,
  },
  {
    id: 'email',
    header: 'Email',
    accessorKey: 'email',
    sortable: true,
    minWidth: 180,
  },
  {
    id: 'role',
    header: 'Role',
    accessorKey: 'role',
    sortable: true,
    width: 110,
  },
  {
    id: 'status',
    header: 'Status',
    width: 110,
    cell: (row) => (
      <Chip
        label={row.status}
        size="small"
        color={row.status === 'Active' ? 'success' : 'default'}
        sx={{ fontWeight: 600, fontSize: 12 }}
      />
    ),
  },
  {
    id: 'orders',
    header: 'Orders',
    accessorKey: 'orders',
    align: 'right',
    sortable: true,
    width: 90,
  },
  {
    id: 'joined',
    header: 'Joined',
    accessorKey: 'joined',
    sortable: true,
    width: 120,
  },
  {
    id: 'actions',
    header: '',
    align: 'right',
    width: 90,
    cell: (row) => (
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5 }}>
        <Tooltip title={`Edit ${row.name}`}>
          <IconButton size="small">
            <Edit sx={{ fontSize: 16 }} />
          </IconButton>
        </Tooltip>
        <Tooltip title={`Delete ${row.name}`}>
          <IconButton size="small" sx={{ color: 'error.main' }}>
            <Delete sx={{ fontSize: 16 }} />
          </IconButton>
        </Tooltip>
      </Box>
    ),
  },
]

// ── SimpleTable demo ──────────────────────────────────────────────────────────

interface Stat {
  metric: string
  today: string
  week: string
  month: string
  trend: 'up' | 'down' | 'flat'
}

const STATS: Stat[] = [
  { metric: 'Page Views', today: '12,430', week: '84,210', month: '342,890', trend: 'up' },
  { metric: 'Unique Visitors', today: '3,841', week: '26,104', month: '98,430', trend: 'up' },
  { metric: 'Bounce Rate', today: '42%', week: '39%', month: '41%', trend: 'flat' },
  { metric: 'Avg. Session', today: '3m 12s', week: '3m 28s', month: '3m 05s', trend: 'down' },
  { metric: 'Conversions', today: '184', week: '1,240', month: '5,820', trend: 'up' },
]

const simpleTableColumns: TableColumn<Stat>[] = [
  { id: 'metric', header: 'Metric', accessorKey: 'metric', minWidth: 150 },
  { id: 'today', header: 'Today', accessorKey: 'today', align: 'right' },
  { id: 'week', header: 'This Week', accessorKey: 'week', align: 'right' },
  { id: 'month', header: 'This Month', accessorKey: 'month', align: 'right' },
  {
    id: 'trend',
    header: 'Trend',
    align: 'center',
    width: 90,
    cell: (row) => (
      <Chip
        label={row.trend === 'up' ? '↑ Up' : row.trend === 'down' ? '↓ Down' : '→ Flat'}
        size="small"
        color={row.trend === 'up' ? 'success' : row.trend === 'down' ? 'error' : 'default'}
        sx={{ fontWeight: 600, fontSize: 11 }}
      />
    ),
  },
]

// ── Page ──────────────────────────────────────────────────────────────────────

const TablesPage: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([])

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Tables
        </Typography>
        <Typography variant="body2" color="text.secondary">
          DataTable and SimpleTable from the NexaPanel library.
        </Typography>
      </Box>

      <Stack spacing={4}>
        {/* ── DataTable demo ── */}
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
            DataTable
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Full-featured: sortable columns, built-in search, pagination, row selection, loading & empty states.
          </Typography>

          <Card>
            <DataTable<User>
              columns={dataTableColumns}
              rows={USERS}
              getRowId={(row) => row.id}
              title="Users"
              searchable
              searchPlaceholder="Search by name, email, role…"
              toolbar={
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Tooltip title="Export">
                    <IconButton size="small" sx={{ color: 'text.secondary' }}>
                      <FileDownload sx={{ fontSize: 18 }} />
                    </IconButton>
                  </Tooltip>
                  <Button variant="contained" size="small" startIcon={<Add />} disableElevation>
                    Add user
                  </Button>
                </Box>
              }
              pagination
              pageSize={5}
              pageSizeOptions={[5, 10, 25]}
              selectable
              selectedIds={selectedIds}
              onSelectionChange={(ids) => setSelectedIds(ids)}
              defaultSortBy="name"
              defaultSortDir="asc"
            />
          </Card>

          {selectedIds.length > 0 && (
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              Selected IDs: {selectedIds.join(', ')}
            </Typography>
          )}
        </Box>

        <Divider />

        {/* ── DataTable loading state demo ── */}
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
            DataTable — Loading state
          </Typography>
          <Card>
            <DataTable<User>
              columns={dataTableColumns.slice(0, 5)}
              rows={[]}
              loading
              pagination
              pageSize={5}
            />
          </Card>
        </Box>

        <Divider />

        {/* ── DataTable empty state demo ── */}
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
            DataTable — Empty state
          </Typography>
          <Card>
            <DataTable<User>
              columns={dataTableColumns.slice(0, 5)}
              rows={[]}
              emptyMessage="No users found. Add one to get started."
            />
          </Card>
        </Box>

        <Divider />

        {/* ── SimpleTable demo ── */}
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
            SimpleTable
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Lightweight: same column API, no sorting or pagination. Great for summary data.
          </Typography>
          <Card>
            <SimpleTable<Stat>
              columns={simpleTableColumns}
              rows={STATS}
              striped
            />
          </Card>
        </Box>

        <Divider />

        {/* ── SimpleTable striped demo ── */}
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
            SimpleTable — Loading state
          </Typography>
          <Card>
            <SimpleTable<Stat>
              columns={simpleTableColumns}
              rows={[]}
              loading
              skeletonRows={4}
            />
          </Card>
        </Box>
      </Stack>
    </Box>
  )
}

export default TablesPage
