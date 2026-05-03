import React, { useState, ElementType } from 'react'
import {
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  List,
  Badge,
  Tooltip,
  alpha,
  useTheme,
} from '@mui/material'
import { ExpandMore, ExpandLess } from '@mui/icons-material'
import { NavItem } from '../../types'

interface Props {
  item: NavItem
  depth?: number
  mini?: boolean
  activePath?: string
  linkComponent?: ElementType
}

export const SidebarNavItem: React.FC<Props> = ({
  item,
  depth = 0,
  mini = false,
  activePath,
  linkComponent,
}) => {
  const theme = useTheme()
  const hasChildren = Boolean(item.children?.length)
  const currentPath = activePath ?? (typeof window !== 'undefined' ? window.location.pathname : '')

  const isActive =
    !hasChildren &&
    Boolean(item.href) &&
    (currentPath === item.href || currentPath.startsWith(item.href + '/'))

  const isChildActive =
    hasChildren &&
    item.children!.some(
      (c) => c.href && (currentPath === c.href || currentPath.startsWith(c.href + '/'))
    )

  const [open, setOpen] = useState(isChildActive)

  // Router-agnostic link props:
  // - native <a>: uses href="..."
  // - react-router-dom Link: uses to="..."
  // - Inertia.js: wrap it — ({ to, ...p }) => <InertiaLink href={to} {...p} />
  const LinkComponent = linkComponent ?? 'a'
  const linkProps =
    item.href && !hasChildren
      ? linkComponent
        ? { to: item.href }
        : { href: item.href }
      : {}

  const handleClick = () => {
    if (hasChildren) setOpen((p) => !p)
    item.onClick?.()
  }

  const iconEl = item.icon ? (
    <ListItemIcon
      sx={{
        minWidth: mini ? 0 : 36,
        color: isActive ? 'primary.main' : 'text.secondary',
        '& svg': { fontSize: 20 },
      }}
    >
      {item.badge !== undefined ? (
        <Badge badgeContent={item.badge} color={item.badgeColor ?? 'error'}>
          {item.icon}
        </Badge>
      ) : (
        item.icon
      )}
    </ListItemIcon>
  ) : null

  const button = (
    <ListItemButton
      selected={isActive}
      disabled={item.disabled}
      onClick={handleClick}
      component={item.href && !hasChildren ? (LinkComponent as React.ElementType) : 'div'}
      {...linkProps}
      sx={{
        pl: mini ? 1.5 : `${12 + depth * 16}px`,
        pr: 1.5,
        py: 0.75,
        mb: 0.25,
        minHeight: 40,
        justifyContent: mini ? 'center' : 'flex-start',
        borderRadius: 2,
        '&:hover': {
          bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.1 : 0.06),
        },
        '&.Mui-selected': { color: 'primary.main' },
      }}
    >
      {iconEl}
      {!mini && (
        <>
          {/* MUI v9: use slotProps instead of primaryTypographyProps */}
          <ListItemText
            primary={item.label}
            slotProps={{
              primary: {
                noWrap: true,
                sx: { fontSize: 13.5, fontWeight: isActive ? 600 : 400 },
              },
            }}
          />
          {hasChildren &&
            (open ? (
              <ExpandLess sx={{ fontSize: 18, color: 'text.secondary' }} />
            ) : (
              <ExpandMore sx={{ fontSize: 18, color: 'text.secondary' }} />
            ))}
        </>
      )}
    </ListItemButton>
  )

  return (
    <>
      {mini ? (
        <Tooltip title={item.label} placement="right" arrow>
          <span>{button}</span>
        </Tooltip>
      ) : (
        button
      )}
      {hasChildren && !mini && (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List disablePadding>
            {item.children!.map((child) => (
              <SidebarNavItem
                key={child.id}
                item={child}
                depth={depth + 1}
                mini={mini}
                activePath={activePath}
                linkComponent={linkComponent}
              />
            ))}
          </List>
        </Collapse>
      )}
    </>
  )
}
