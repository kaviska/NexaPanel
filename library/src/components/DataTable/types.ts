import { ReactNode } from 'react'

/** Column definition shared by DataTable and SimpleTable */
export interface TableColumn<T = Record<string, unknown>> {
  /** Unique column key */
  id: string

  /** Column header label */
  header: ReactNode

  /**
   * Custom cell renderer. Takes priority over accessorKey.
   * Return any ReactNode — avatars, chips, buttons, etc.
   */
  cell?: (row: T, rowIndex: number) => ReactNode

  /**
   * Simple key accessor. Used when cell is not provided.
   * Also used for client-side sort and search matching.
   */
  accessorKey?: keyof T & string

  /** Fixed column width (px or CSS string) */
  width?: number | string

  /** Minimum column width in px */
  minWidth?: number

  /** Text alignment — default 'left' */
  align?: 'left' | 'center' | 'right'

  /** Enable sort toggle on this column */
  sortable?: boolean

  /**
   * Custom sort value extractor for client-side sorting.
   * Falls back to accessorKey if not provided.
   */
  sortAccessor?: (row: T) => string | number
}

export interface DataTableProps<T = Record<string, unknown>> {
  columns: TableColumn<T>[]
  rows: T[]

  /**
   * Extract a stable unique ID from a row.
   * Falls back to row index when not provided.
   */
  getRowId?: (row: T, index: number) => string | number

  // ── Toolbar ────────────────────────────────────────────
  /** Custom content rendered on the right of the toolbar */
  toolbar?: ReactNode

  /** Title shown on the left of the toolbar */
  title?: string

  // ── Built-in search (client-side) ──────────────────────
  /** Show a search box in the toolbar that filters rows by accessorKey values */
  searchable?: boolean
  searchPlaceholder?: string

  // ── Sorting ────────────────────────────────────────────
  /**
   * Default sort column id (uncontrolled).
   * Pass `sortBy` + `onSort` for server-side / controlled sort.
   */
  defaultSortBy?: string
  defaultSortDir?: 'asc' | 'desc'

  /** Controlled sort column — triggers server-side sort mode */
  sortBy?: string
  sortDir?: 'asc' | 'desc'

  /**
   * Called when user clicks a sortable column header.
   * Presence of this prop switches sorting to server-side mode.
   */
  onSort?: (colId: string, dir: 'asc' | 'desc') => void

  // ── Pagination ─────────────────────────────────────────
  /** Show pagination controls — default false */
  pagination?: boolean

  /**
   * Rows per page. Also used as initial value for the row-per-page selector.
   * Default: first value of pageSizeOptions (10).
   */
  pageSize?: number
  pageSizeOptions?: number[]

  /**
   * Total row count — required for server-side pagination.
   * When provided, rows are NOT sliced internally.
   */
  totalRows?: number

  /** Controlled current page (0-indexed) */
  page?: number

  /**
   * Called when page or page size changes.
   * Presence of this prop switches pagination to server-side mode.
   */
  onPageChange?: (page: number, pageSize: number) => void

  // ── Row selection ──────────────────────────────────────
  /** Show checkboxes for row selection */
  selectable?: boolean

  /** Controlled selected row IDs */
  selectedIds?: (string | number)[]

  /** Called when selection changes */
  onSelectionChange?: (ids: (string | number)[], rows: T[]) => void

  // ── State ──────────────────────────────────────────────
  /** Show skeleton rows instead of data */
  loading?: boolean

  /** Message shown when rows is empty */
  emptyMessage?: string

  /** Icon shown in empty state */
  emptyIcon?: ReactNode

  // ── Appearance ─────────────────────────────────────────
  size?: 'small' | 'medium'
  striped?: boolean
  stickyHeader?: boolean
  maxHeight?: number | string
}

export interface SimpleTableProps<T = Record<string, unknown>> {
  columns: TableColumn<T>[]
  rows: T[]

  /** Accessible caption for screen readers */
  caption?: string

  /** Show skeleton loading rows */
  loading?: boolean

  /** Number of skeleton rows to show while loading — default 5 */
  skeletonRows?: number

  /** Message shown when rows is empty */
  emptyMessage?: string

  /** Icon shown in empty state */
  emptyIcon?: ReactNode

  size?: 'small' | 'medium'
  striped?: boolean
  stickyHeader?: boolean
  maxHeight?: number | string
}
