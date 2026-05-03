import React from 'react'
import {
  Dashboard,
  People,
  Settings,
  Analytics,
  ShoppingCart,
  Inbox,
  Help,
  FolderOpen,
  PersonAdd,
  TableChart,
} from '@mui/icons-material'
import type { NavSection } from '@nexapanel'

export const navSections: NavSection[] = [
  {
    id: 'overview',
    title: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: <Dashboard />, href: '/' },
      { id: 'analytics', label: 'Analytics', icon: <Analytics />, href: '/analytics' },
    ],
  },
  {
    id: 'manage',
    title: 'Manage',
    items: [
      {
        id: 'users',
        label: 'Users',
        icon: <People />,
        children: [
          { id: 'users-list', label: 'All Users', icon: <People />, href: '/users' },
          { id: 'users-new', label: 'Add User', icon: <PersonAdd />, href: '/users/new' },
        ],
      },
      {
        id: 'orders',
        label: 'Orders',
        icon: <ShoppingCart />,
        href: '/orders',
        badge: 5,
        badgeColor: 'error',
      },
      { id: 'inbox', label: 'Inbox', icon: <Inbox />, href: '/inbox', badge: 3, badgeColor: 'primary' },
      { id: 'files', label: 'Files', icon: <FolderOpen />, href: '/files' },
      { id: 'tables', label: 'Tables', icon: <TableChart />, href: '/tables' },
    ],
  },
  {
    id: 'system',
    title: 'System',
    items: [
      { id: 'settings', label: 'Settings', icon: <Settings />, href: '/settings' },
      { id: 'help', label: 'Help', icon: <Help />, href: '/help' },
    ],
  },
]
