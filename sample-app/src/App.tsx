import React from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { DashboardLayout } from '@nexapanel'
import { navSections } from './nav'
import { Logo, LogoCollapsed } from './components/Logo'
import { UserMenu } from './components/UserMenu'
import DashboardPage from './pages/DashboardPage'
import UsersPage from './pages/UsersPage'
import SettingsPage from './pages/SettingsPage'
import PlaceholderPage from './pages/PlaceholderPage'
import TablesPage from './pages/TablesPage'

function AppLayout() {
  const { pathname } = useLocation()

  return (
    <DashboardLayout
      navSections={navSections}
      logo={<Logo />}
      logoCollapsed={<LogoCollapsed />}
      topbarTitle="NexaPanel"
      topbarContent={<UserMenu />}
      linkComponent={Link}
      activePath={pathname}
      defaultThemeMode="light"
      showThemeToggle
    >
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/users/new" element={<PlaceholderPage title="Add User" />} />
        <Route path="/analytics" element={<PlaceholderPage title="Analytics" />} />
        <Route path="/orders" element={<PlaceholderPage title="Orders" />} />
        <Route path="/inbox" element={<PlaceholderPage title="Inbox" />} />
        <Route path="/files" element={<PlaceholderPage title="Files" />} />
        <Route path="/tables" element={<TablesPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/help" element={<PlaceholderPage title="Help" />} />
      </Routes>
    </DashboardLayout>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}
