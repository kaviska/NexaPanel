import React, { useState, useMemo, useCallback } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TablePagination,
  Checkbox,
  Box,
  Typography,
  Skeleton,
  Toolbar,
  InputAdornment,
  OutlinedInput,
  alpha,
  useTheme,
} from '@mui/material'
import { Search, Inbox } from '@mui/icons-material'
import { DataTableProps, TableColumn } from './types'

const DEFAULT_PAGE_SIZES = [10, 25, 50, 100]
const SKELETON_ROWS = 6

// ── Helpers ─────────────────────────────────────────────────────────────────

function sortRows<T>(
  rows: T[],
  sortBy: string,
  sortDir: 'asc' | 'desc',
  columns: TableColumn<T>[]
): T[] {
  const col = columns.find((c) => c.id === sortBy)
  if (!col) return rows

  return [...rows].sort((a, b) => {
    let aVal: string | number
    let bVal: string | number

    if (col.sortAccessor) {
      aVal = col.sortAccessor(a)
      bVal = col.sortAccessor(b)
    } else if (col.accessorKey) {
      aVal = (a[col.accessorKey] as unknown as string | number) ?? ''
      bVal = (b[col.accessorKey] as unknown as string | number) ?? ''
    } else {
      return 0
    }

    if (aVal < bVal) return sortDir === 'asc' ? -1 : 1
    if (aVal > bVal) return sortDir === 'asc' ? 1 : -1
    return 0
  })
}

function filterRows<T>(
  rows: T[],
  query: string,
  columns: TableColumn<T>[]
): T[] {
  const q = query.toLowerCase().trim()
  if (!q) return rows
  return rows.filter((row) =>
    columns.some((col) => {
      if (!col.accessorKey) return false
      return String(row[col.accessorKey] ?? '').toLowerCase().includes(q)
    })
  )
}

// ── Component ────────────────────────────────────────────────────────────────

export function DataTable<T extends Record<string, unknown>>({
  columns,
  rows,
  getRowId,
  // toolbar
  toolbar,
  title,
  // search
  searchable = false,
  searchPlaceholder = 'Search…',
  // sort
  defaultSortBy = '',
  defaultSortDir = 'asc',
  sortBy: sortByControlled,
  sortDir: sortDirControlled,
  onSort,
  // pagination
  pagination = false,
  pageSize: pageSizeProp,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
  totalRows,
  page: pageControlled,
  onPageChange,
  // selection
  selectable = false,
  selectedIds: selectedIdsControlled,
  onSelectionChange,
  // state
  loading = false,
  emptyMessage = 'No data to display',
  emptyIcon,
  // appearance
  size = 'medium',
  striped = false,
  stickyHeader = false,
  maxHeight,
}: DataTableProps<T>) {
  const theme = useTheme()

  // ── Internal state ─────────────────────────────────────
  const [sortByInt, setSortByInt] = useState(defaultSortBy)
  const [sortDirInt, setSortDirInt] = useState<'asc' | 'desc'>(defaultSortDir)
  const [pageInt, setPageInt] = useState(0)
  const [rowsPerPageInt, setRowsPerPageInt] = useState(
    pageSizeProp ?? pageSizeOptions[0] ?? 10
  )
  const [selectedInt, setSelectedInt] = useState<Set<string | number>>(new Set())
  const [searchQuery, setSearchQuery] = useState('')

  // ── Mode detection ─────────────────────────────────────
  const isServerSort = Boolean(onSort)
  const isServerPage = Boolean(onPageChange) || Boolean(totalRows)

  // ── Active values (controlled or internal) ─────────────
  const activeSortBy = isServerSort ? (sortByControlled ?? '') : sortByInt
  const activeSortDir = isServerSort ? (sortDirControlled ?? 'asc') : sortDirInt
  const activePage = isServerPage ? (pageControlled ?? 0) : pageInt
  const activeRPP = pageSizeProp ?? rowsPerPageInt
  const activeTotal = totalRows ?? rows.length

  const getRowIdFn = useCallback(
    (row: T, index: number): string | number => getRowId?.(row, index) ?? index,
    [getRowId]
  )

  // ── Data processing (client-side) ──────────────────────
  const processedRows = useMemo(() => {
    let result = rows

    if (searchable && searchQuery) {
      result = filterRows(result, searchQuery, columns)
    }

    if (!isServerSort && activeSortBy) {
      result = sortRows(result, activeSortBy, activeSortDir, columns)
    }

    if (pagination && !isServerPage) {
      const start = activePage * activeRPP
      result = result.slice(start, start + activeRPP)
    }

    return result
  }, [rows, searchable, searchQuery, isServerSort, isServerPage, activeSortBy, activeSortDir, activePage, activeRPP, pagination, columns])

  // When searching client-side, recalculate total for pagination
  const displayTotal = useMemo(() => {
    if (isServerPage) return activeTotal
    if (searchable && searchQuery) {
      return filterRows(rows, searchQuery, columns).length
    }
    return activeTotal
  }, [isServerPage, activeTotal, searchable, searchQuery, rows, columns])

  const selectedSet: Set<string | number> = selectedIdsControlled
    ? new Set(selectedIdsControlled)
    : selectedInt

  // ── Sort handler ────────────────────────────────────────
  const handleSort = (colId: string) => {
    const newDir = activeSortBy === colId && activeSortDir === 'asc' ? 'desc' : 'asc'
    if (isServerSort) {
      onSort!(colId, newDir)
    } else {
      setSortByInt(colId)
      setSortDirInt(newDir)
      setPageInt(0)
    }
  }

  // ── Pagination handlers ─────────────────────────────────
  const handlePageChange = (_: unknown, newPage: number) => {
    if (isServerPage) {
      onPageChange?.(newPage, activeRPP)
    } else {
      setPageInt(newPage)
    }
  }

  const handleRPPChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSize = parseInt(e.target.value, 10)
    if (isServerPage) {
      onPageChange?.(0, newSize)
    } else {
      setRowsPerPageInt(newSize)
      setPageInt(0)
    }
  }

  // ── Selection handlers ──────────────────────────────────
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const ids = processedRows.map((r, i) => getRowIdFn(r, i))
      const next = new Set<string | number>(ids)
      if (!selectedIdsControlled) setSelectedInt(next)
      onSelectionChange?.(ids, processedRows)
    } else {
      if (!selectedIdsControlled) setSelectedInt(new Set())
      onSelectionChange?.([], [])
    }
  }

  const handleSelectRow = (row: T, rowIndex: number) => {
    const id = getRowIdFn(row, rowIndex)
    const next = new Set(selectedSet)
    next.has(id) ? next.delete(id) : next.add(id)
    if (!selectedIdsControlled) setSelectedInt(next)
    const nextRows = rows.filter((r, i) => next.has(getRowIdFn(r, i)))
    onSelectionChange?.([...next], nextRows)
  }

  const selectedCount = selectedSet.size
  const allSelected =
    processedRows.length > 0 &&
    processedRows.every((r, i) => selectedSet.has(getRowIdFn(r, i)))
  const someSelected = processedRows.some((r, i) => selectedSet.has(getRowIdFn(r, i))) && !allSelected

  const colSpan = columns.length + (selectable ? 1 : 0)

  const hasToolbar = Boolean(title || toolbar || searchable)
  const showToolbar = hasToolbar || (selectable && selectedCount > 0)

  const BORDER = `1px solid ${theme.palette.divider}`

  // ── Render ──────────────────────────────────────────────
  return (
    <Box>
      {/* ── Toolbar ── */}
      {showToolbar && (
        <Toolbar
          disableGutters
          sx={{
            px: 2,
            minHeight: '56px !important',
            gap: 1,
            borderBottom: BORDER,
            transition: 'background-color 0.2s',
            ...(selectedCount > 0 && {
              bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.12 : 0.07),
            }),
          }}
        >
          {selectedCount > 0 ? (
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.main', flex: 1 }}>
              {selectedCount} row{selectedCount !== 1 ? 's' : ''} selected
            </Typography>
          ) : (
            <>
              {title && (
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mr: 2 }}>
                  {title}
                </Typography>
              )}

              {searchable && (
                <OutlinedInput
                  size="small"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setPageInt(0) }}
                  placeholder={searchPlaceholder}
                  startAdornment={
                    <InputAdornment position="start">
                      <Search sx={{ fontSize: 18, color: 'text.secondary' }} />
                    </InputAdornment>
                  }
                  sx={{
                    fontSize: 13,
                    width: 220,
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' },
                    bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.025)',
                  }}
                />
              )}

              <Box sx={{ flex: 1 }} />
              {toolbar}
            </>
          )}
        </Toolbar>
      )}

      {/* ── Table ── */}
      <TableContainer sx={maxHeight ? { maxHeight } : undefined}>
        <Table size={size} stickyHeader={stickyHeader}>
          <TableHead>
            <TableRow>
              {selectable && (
                <TableCell
                  padding="checkbox"
                  sx={{ width: 48, borderBottom: BORDER }}
                >
                  <Checkbox
                    size="small"
                    checked={allSelected}
                    indeterminate={someSelected}
                    onChange={handleSelectAll}
                  />
                </TableCell>
              )}
              {columns.map((col) => (
                <TableCell
                  key={col.id}
                  align={col.align ?? 'left'}
                  sortDirection={activeSortBy === col.id ? activeSortDir : false}
                  sx={{
                    width: col.width,
                    minWidth: col.minWidth,
                    whiteSpace: 'nowrap',
                    fontWeight: 700,
                    fontSize: 12,
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    color: 'text.secondary',
                    borderBottom: BORDER,
                  }}
                >
                  {col.sortable ? (
                    <TableSortLabel
                      active={activeSortBy === col.id}
                      direction={activeSortBy === col.id ? activeSortDir : 'asc'}
                      onClick={() => handleSort(col.id)}
                    >
                      {col.header}
                    </TableSortLabel>
                  ) : (
                    col.header
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {/* ── Loading state ── */}
            {loading &&
              Array.from({ length: SKELETON_ROWS }).map((_, i) => (
                <TableRow key={`sk-${i}`}>
                  {selectable && (
                    <TableCell padding="checkbox">
                      <Skeleton variant="rectangular" width={16} height={16} sx={{ borderRadius: 0.5, mx: 'auto' }} />
                    </TableCell>
                  )}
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

            {/* ── Empty state ── */}
            {!loading && processedRows.length === 0 && (
              <TableRow>
                <TableCell colSpan={colSpan} sx={{ border: 0 }}>
                  <Box sx={{ py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, color: 'text.secondary' }}>
                    {emptyIcon ?? <Inbox sx={{ fontSize: 48, opacity: 0.25 }} />}
                    <Typography variant="body2" color="text.secondary">
                      {searchQuery ? `No results for "${searchQuery}"` : emptyMessage}
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}

            {/* ── Data rows ── */}
            {!loading &&
              processedRows.map((row, rowIndex) => {
                const rowId = getRowIdFn(row, rowIndex)
                const isSelected = selectedSet.has(rowId)

                return (
                  <TableRow
                    key={rowId}
                    hover
                    selected={isSelected}
                    onClick={selectable ? () => handleSelectRow(row, rowIndex) : undefined}
                    sx={{
                      cursor: selectable ? 'pointer' : 'default',
                      ...(striped &&
                        rowIndex % 2 === 1 && {
                          bgcolor:
                            theme.palette.mode === 'dark'
                              ? 'rgba(255,255,255,0.025)'
                              : 'rgba(0,0,0,0.018)',
                        }),
                    }}
                  >
                    {selectable && (
                      <TableCell
                        padding="checkbox"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Checkbox
                          size="small"
                          checked={isSelected}
                          onChange={() => handleSelectRow(row, rowIndex)}
                        />
                      </TableCell>
                    )}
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
                )
              })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ── Pagination ── */}
      {pagination && (
        <TablePagination
          component="div"
          count={displayTotal}
          page={activePage}
          rowsPerPage={activeRPP}
          rowsPerPageOptions={pageSizeOptions}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRPPChange}
          sx={{ borderTop: BORDER }}
        />
      )}
    </Box>
  )
}
