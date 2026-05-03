# NexaPanel — Dashboard Layout Library

A modern, highly customizable React dashboard layout with sidebar navigation, topbar, dark/light theme, and full TypeScript support. Built on MUI v6.

---

## Folder structure

```
library/src/
  components/
    DashboardLayout.tsx   ← main entry-point component
    Sidebar/
      Sidebar.tsx         ← sidebar drawer (responsive)
      SidebarNavItem.tsx  ← single nav item (recursive, supports children)
    Topbar/
      Topbar.tsx          ← fixed top app bar
  hooks/
    useLayout.ts          ← context + useLayout() hook
  theme/
    index.ts              ← createNexaTheme(mode) factory
  types/
    index.ts              ← all TypeScript interfaces
  index.ts                ← public exports
```

---

## Quick start

```tsx
import { DashboardLayout } from '@nexapanel'
import type { NavSection } from '@nexapanel'

const nav: NavSection[] = [
  {
    id: 'main',
    title: 'Main',
    items: [
      { id: 'home',     label: 'Dashboard', icon: <HomeIcon />,  href: '/' },
      { id: 'users',    label: 'Users',     icon: <PeopleIcon />, href: '/users' },
      { id: 'settings', label: 'Settings',  icon: <SettingsIcon />, href: '/settings' },
    ],
  },
]

export default function App() {
  return (
    <DashboardLayout navSections={nav} topbarTitle="My App" showThemeToggle>
      <h1>Hello world</h1>
    </DashboardLayout>
  )
}
```

---

## DashboardLayout props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | — | Page content rendered in the main area |
| `navItems` | `NavItem[]` | — | Flat nav list (no section titles). Use OR `navSections`. |
| `navSections` | `NavSection[]` | — | Grouped nav with optional section titles. |
| `logo` | `ReactNode` | `"NexaPanel"` text | Logo shown in sidebar header when expanded |
| `logoCollapsed` | `ReactNode` | `"N"` text | Logo shown when sidebar is in mini (icon-only) mode |
| `sidebarFooter` | `ReactNode` | — | Content rendered at the bottom of the sidebar |
| `topbarTitle` | `string` | — | Title text in the topbar |
| `topbarContent` | `ReactNode` | — | Right-side content in topbar (avatars, buttons, etc.) |
| `defaultThemeMode` | `'light' \| 'dark'` | `'light'` | Initial theme (uncontrolled) |
| `themeMode` | `'light' \| 'dark'` | — | Controlled theme mode |
| `onThemeModeChange` | `(mode) => void` | — | Called when user toggles theme |
| `sidebarWidth` | `number` | `260` | Sidebar width in px when expanded |
| `sidebarMiniWidth` | `number` | `68` | Sidebar width in px in mini (icon-only) mode |
| `linkComponent` | `ElementType` | native `<a>` | Custom link element for nav items |
| `activePath` | `string` | `window.location.pathname` | Active path for nav highlight |
| `showThemeToggle` | `boolean` | `true` | Show dark/light toggle in topbar |

---

## NavItem interface

```ts
interface NavItem {
  id: string              // unique key
  label: string           // display text
  icon?: ReactNode        // any React icon (MUI, Heroicons, etc.)
  href?: string           // navigation target
  onClick?: () => void    // called on click (in addition to navigation)
  children?: NavItem[]    // nested items (accordion expand)
  badge?: string | number // badge count shown on icon
  badgeColor?: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'
  disabled?: boolean
}
```

## NavSection interface

```ts
interface NavSection {
  id: string       // unique key
  title?: string   // optional section heading (hidden in mini mode)
  items: NavItem[]
}
```

---

## Router integration

### React Router v6/v7

```tsx
import { Link, useLocation } from 'react-router-dom'

function AppLayout() {
  const { pathname } = useLocation()
  return (
    <DashboardLayout
      navSections={nav}
      linkComponent={Link}   // uses `to` prop automatically
      activePath={pathname}  // accurate active state
    >
      <Outlet />
    </DashboardLayout>
  )
}
```

### Inertia.js (Laravel React Starter Kit)

```tsx
import { Link } from '@inertiajs/react'
import { usePage } from '@inertiajs/react'

// Wrap Inertia Link because it uses `href`, not `to`
const InertiaLink = ({ to, ...props }: { to: string; [k: string]: unknown }) => (
  <Link href={to} {...props} />
)

function AppLayout({ children }: { children: React.ReactNode }) {
  const { url } = usePage()
  return (
    <DashboardLayout
      navSections={nav}
      linkComponent={InertiaLink}
      activePath={url}
    >
      {children}
    </DashboardLayout>
  )
}
```

### Plain React (no router)

```tsx
// Use onClick for navigation, href for anchor fallback
const nav = [
  {
    id: 'home',
    label: 'Home',
    icon: <HomeIcon />,
    href: '#',
    onClick: () => setPage('home'),
  },
]
```

---

## Theme customization

The layout uses MUI's `ThemeProvider` internally. To extend the theme, use `createNexaTheme` as a base:

```tsx
import { createNexaTheme } from '@nexapanel'
import { createTheme } from '@mui/material'

const myTheme = createTheme(createNexaTheme('dark'), {
  palette: {
    primary: { main: '#f59e0b' }, // override brand color
  },
})
```

To fully control the theme from outside, pass `themeMode` as a controlled prop and manage it in your own state.

---

## Sidebar customization

```tsx
<DashboardLayout
  sidebarWidth={280}        // wider sidebar
  sidebarMiniWidth={56}     // narrower mini mode
  logo={<MyLogo />}         // custom logo (expanded)
  logoCollapsed={<MyIcon />}// custom logo (mini)
  sidebarFooter={           // user card at bottom
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Avatar src="/me.jpg" sx={{ width: 32, height: 32 }} />
      <Typography variant="body2" fontWeight={600}>John Doe</Typography>
    </Box>
  }
>
  ...
</DashboardLayout>
```

---

## useLayout hook

Access layout state from any component inside `<DashboardLayout>`:

```tsx
import { useLayout } from '@nexapanel'

function MyComponent() {
  const { themeMode, setThemeMode, sidebarMini, setSidebarMini } = useLayout()
  return (
    <button onClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}>
      Toggle theme
    </button>
  )
}
```

| Value | Type | Description |
|-------|------|-------------|
| `sidebarOpen` | `boolean` | Mobile drawer open state |
| `setSidebarOpen` | `(v: boolean) => void` | Open/close mobile drawer |
| `sidebarMini` | `boolean` | Desktop mini (icon-only) mode |
| `setSidebarMini` | `(v: boolean) => void` | Toggle mini mode |
| `themeMode` | `'light' \| 'dark'` | Current theme mode |
| `setThemeMode` | `(mode) => void` | Change theme mode |
| `sidebarWidth` | `number` | Full sidebar width |
| `sidebarMiniWidth` | `number` | Mini sidebar width |

---

## Peer dependencies

The library uses these — they must be installed in the consuming project:

```json
"@mui/material": ">=6",
"@mui/icons-material": ">=6",
"@emotion/react": ">=11",
"@emotion/styled": ">=11",
"react": ">=18",
"react-dom": ">=18"
```

---

## What this is NOT

- Not a published npm package — imported via Vite path alias `@nexapanel → library/src`
- Not a UI component kit — only layout primitives (sidebar, topbar, shell)
- Does not include routing — bring your own router
