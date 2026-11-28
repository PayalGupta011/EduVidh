import React, { useState, useMemo } from 'react'
import { Search, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react'

export default function DataTable({
  columns = [],
  data = [],
  searchKey = 'title',
  searchPlaceholder = 'Search records...',
  emptyMessage = 'No records found',
  categories = [],
  selectedCategory = 'all',
  onCategoryChange = null,
  statuses = [],
  selectedStatus = 'all',
  onStatusChange = null,
  onAdd = null,
  addLabel = 'Create New',
  loading = false,
  pageSize = 8
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  // Filter data based on search and selected category/status
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      // Search filter
      const searchTarget = item[searchKey] || ''
      const matchesSearch = String(searchTarget)
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

      // Category filter
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory

      // Status filter
      const matchesStatus =
        selectedStatus === 'all' || item.status === selectedStatus

      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [data, searchKey, searchTerm, selectedCategory, selectedStatus])

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize))
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredData.slice(start, start + pageSize)
  }, [filteredData, currentPage, pageSize])

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage)
    }
  }

  return (
    <div className="admin-datatable-container">
      {/* Top Controls Toolbar */}
      <div className="admin-datatable-toolbar">
        <div className="admin-datatable-search-box">
          <Search size={15} style={{ color: '#8C86A2', flexShrink: 0 }} />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          {/* Category Filter */}
          {categories.length > 0 && onCategoryChange && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: '#6B7280' }}>Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => {
                  onCategoryChange(e.target.value)
                  setCurrentPage(1)
                }}
                className="admin-form-input"
                style={{ width: 'auto', padding: '6px 10px', fontSize: '12.5px' }}
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Status Filter */}
          {statuses.length > 0 && onStatusChange && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: '#6B7280' }}>Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => {
                  onStatusChange(e.target.value)
                  setCurrentPage(1)
                }}
                className="admin-form-input"
                style={{ width: 'auto', padding: '6px 10px', fontSize: '12.5px' }}
              >
                <option value="all">All Statuses</option>
                {statuses.map((st) => (
                  <option key={st} value={st}>
                    {st.charAt(0).toUpperCase() + st.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Add New Button */}
          {onAdd && (
            <button
              type="button"
              onClick={onAdd}
              className="admin-btn admin-btn-primary"
              style={{ padding: '8px 16px', fontSize: '12.5px' }}
            >
              + {addLabel}
            </button>
          )}
        </div>
      </div>

      {/* Main Table Content */}
      <div className="admin-table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  style={col.width ? { width: col.width } : undefined}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length} style={{ textAlign: 'center', padding: '48px 0', color: '#8C86A2' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '13px' }}>
                    <div style={{ width: '18px', height: '18px', border: '2px solid #7600E8', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                    Loading records...
                  </div>
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#FAF5FF', color: '#7600E8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
                      <AlertCircle size={22} />
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#17152B' }}>{emptyMessage}</span>
                    <span style={{ fontSize: '12px', color: '#8C86A2', marginTop: '4px' }}>
                      Try adjusting your search query or filter settings.
                    </span>
                  </div>
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rowIdx) => (
                <tr key={row.id || rowIdx}>
                  {columns.map((col, colIdx) => (
                    <td key={colIdx}>
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Bottom Pagination Footer */}
      {!loading && filteredData.length > 0 && (
        <div className="admin-datatable-pagination">
          <div>
            Showing{' '}
            <strong style={{ color: '#17152B' }}>
              {Math.min(filteredData.length, (currentPage - 1) * pageSize + 1)}
            </strong>{' '}
            to{' '}
            <strong style={{ color: '#17152B' }}>
              {Math.min(filteredData.length, currentPage * pageSize)}
            </strong>{' '}
            of <strong style={{ color: '#17152B' }}>{filteredData.length}</strong> records
          </div>

          <div className="admin-pagination-btns">
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="admin-pagination-btn"
              aria-label="Previous page"
            >
              <ChevronLeft size={14} />
            </button>

            <span style={{ padding: '0 8px', fontWeight: 600, color: '#17152B' }}>
              Page {currentPage} of {totalPages}
            </span>

            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="admin-pagination-btn"
              aria-label="Next page"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
