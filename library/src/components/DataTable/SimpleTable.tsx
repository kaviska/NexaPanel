import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Typography,
  Skeleton,
  useTheme,
} from '@mui/material'
import { Inbox } from '@mui/icons-material'
import { SimpleTableProps } from './types'

export function SimpleTable<T extends Record<string, unknown>>({
  columns,
  rows,
  caption,
  loading = false,
  skeletonRows = 5,
  emptyMessage = 'No data to display',
  emptyIcon,
  size = 'medium',
  striped = false,
  stickyHeader = false,
  maxHeight,
}: SimpleTableProps<T>) {
  const theme = useTheme()
  const BORDER = `1px solid ${theme.palette.divider}`

  return (
    <TableContainer sx={maxHeight ? { maxHeight } : undefined}>
      <Table size={size} stickyHeader={stickyHeader} aria-label={caption}>
        {caption && <caption style={{ captionSide: 'top', textAlign: 'left', padding: '12px 16px', fontSize: 13, color: theme.palette.text.secondary }}>{caption}</caption>}

        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell
                key={col.id}
                align={col.align ?? 'left'}
                sx={{
                  width: col.width,
                  minWidth: col.minWidth,
                  fontWeight: 700,
                  fontSize: 12,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: 'text.secondary',
                  whiteSpace: 'nowrap',
                  borderBottom: BORDER,
                }}
              >
                {col.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {/* Loading skeletons */}
          {loading &&
            Array.from({ length: skeletonRows }).map((_, i) => (
              <TableRow key={`sk-${i}`}>
                {columns.map((col) => (
                  <TableCell key={col.id} align={col.align}>
                    <Skeleton
                      variant="text"
                      sx={{ fontSize: 14, maxWidth: typeof col.width === 'number' ? col.width : 140 }}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}

          {/* Empty state */}
          {!loading && rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length} sx={{ border: 0 }}>
                <Box sx={{ py: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
                  {emptyIcon ?? <Inbox sx={{ fontSize: 40, opacity: 0.25, color: 'text.secondary' }} />}
                  <Typography variant="body2" color="text.secondary">
                    {emptyMessage}
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
          )}

          {/* Data rows */}
          {!loading &&
            rows.map((row, rowIndex) => (
              <TableRow
                key={rowIndex}
                hover
                sx={{
                  ...(striped &&
                    rowIndex % 2 === 1 && {
                      bgcolor:
                        theme.palette.mode === 'dark'
                          ? 'rgba(255,255,255,0.025)'
                          : 'rgba(0,0,0,0.018)',
                    }),
                }}
              >
                {columns.map((col) => (
                  <TableCell key={col.id} align={col.align}>
                    {col.cell
                      ? col.cell(row, rowIndex)
                      : col.accessorKey != null
                      ? String(row[col.accessorKey] ?? '')
                      : null}
                  </TableCell>
                ))}
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
