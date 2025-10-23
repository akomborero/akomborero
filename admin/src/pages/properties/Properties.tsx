import { useEffect, useMemo, useState } from 'react'
import { approveListing, fetchListings, type Listing } from './api'
import { Input } from '../../components/ui/input'
import { Button } from '../../components/ui/button'

export default function Properties() {
  const [data, setData] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState({ q: '', status: '', location: '' })

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetchListings({ search: filters.q, status: filters.status, location: filters.location })
      setData(res)
    } catch (e: any) {
      setError(e?.response?.data?.detail || 'Failed to fetch properties')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const visible = useMemo(() => data, [data])

  async function handleApprove(id: number) {
    await approveListing(id)
    await load()
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-2">
        <div className="w-60">
          <Input placeholder="Search" value={filters.q} onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))} />
        </div>
        <div className="w-60">
          <Input placeholder="Location" value={filters.location} onChange={(e) => setFilters((f) => ({ ...f, location: e.target.value }))} />
        </div>
        <div className="w-60">
          <Input placeholder="Status" value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))} />
        </div>
        <Button onClick={load}>Apply Filters</Button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div className="text-destructive">{error}</div>}

      {!loading && !error && (
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th className="p-3 font-medium">Title</th>
                <th className="p-3 font-medium">Location</th>
                <th className="p-3 font-medium">Price</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">Agent</th>
                <th className="p-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row.id} className="border-t">
                  <td className="p-3">{row.title}</td>
                  <td className="p-3">{row.location}</td>
                  <td className="p-3">{new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(row.price)}</td>
                  <td className="p-3">{row.status}</td>
                  <td className="p-3">{row.agent || '-'}</td>
                  <td className="p-3 text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline">View</Button>
                      <Button size="sm" onClick={() => handleApprove(row.id)}>Approve</Button>
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-muted-foreground">No listings found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
