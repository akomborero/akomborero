import { useEffect, useState } from 'react'
import { fetchReports } from './api'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import Papa from 'papaparse'
import { saveAs } from 'file-saver'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export default function Reports() {
  const [reports, setReports] = useState<any[]>([])
  const [filters, setFilters] = useState({ user_type: '', location: '', status: '', property: '', start: '', end: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchReports(filters)
      setReports(data)
    } catch (e: any) {
      setError(e?.response?.data?.detail || 'Failed to load reports')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function exportCSV() {
    const csv = Papa.unparse(reports)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    saveAs(blob, 'reports.csv')
  }

  function exportPDF() {
    const doc = new jsPDF()
    const columns = Object.keys(reports[0] || {})
    const rows = reports.map((r) => columns.map((c) => String(r[c] ?? '')))
    autoTable(doc, { head: [columns], body: rows })
    doc.save('reports.pdf')
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-2">
        <Input className="w-48" placeholder="User type" value={filters.user_type} onChange={(e) => setFilters((f) => ({ ...f, user_type: e.target.value }))} />
        <Input className="w-48" placeholder="Location" value={filters.location} onChange={(e) => setFilters((f) => ({ ...f, location: e.target.value }))} />
        <Input className="w-48" placeholder="Status" value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))} />
        <Input className="w-48" placeholder="Property" value={filters.property} onChange={(e) => setFilters((f) => ({ ...f, property: e.target.value }))} />
        <Input className="w-48" placeholder="Start date" value={filters.start} onChange={(e) => setFilters((f) => ({ ...f, start: e.target.value }))} />
        <Input className="w-48" placeholder="End date" value={filters.end} onChange={(e) => setFilters((f) => ({ ...f, end: e.target.value }))} />
        <Button onClick={load}>Apply Filters</Button>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" onClick={exportCSV}>Export CSV</Button>
          <Button onClick={exportPDF}>Export PDF</Button>
        </div>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div className="text-destructive">{error}</div>}

      {!loading && !error && (
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                {Object.keys(reports[0] || {}).map((key) => (
                  <th key={key} className="p-3 font-medium">{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reports.map((row, idx) => (
                <tr key={idx} className="border-t">
                  {Object.keys(reports[0] || {}).map((key) => (
                    <td key={key} className="p-3">{String(row[key] ?? '')}</td>
                  ))}
                </tr>
              ))}
              {reports.length === 0 && (
                <tr>
                  <td className="p-6 text-center text-muted-foreground">No results</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
