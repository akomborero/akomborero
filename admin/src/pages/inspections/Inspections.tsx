import { useEffect, useState } from 'react'
import { cancelInspection, fetchInspections, rescheduleInspection } from './api'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'

export default function Inspections() {
  const [inspections, setInspections] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchInspections()
      setInspections(data)
    } catch (e: any) {
      setError(e?.response?.data?.detail || 'Failed to load inspections')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <div className="space-y-4">
      {loading && <div>Loading...</div>}
      {error && <div className="text-destructive">{error}</div>}
      {!loading && !error && (
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th className="p-3 font-medium">Property</th>
                <th className="p-3 font-medium">Tenant</th>
                <th className="p-3 font-medium">Date</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {inspections.map((i) => (
                <tr key={i.id} className="border-t">
                  <td className="p-3">{i.property?.title || i.property_id}</td>
                  <td className="p-3">{i.tenant?.name || i.tenant_id}</td>
                  <td className="p-3">{new Date(i.datetime).toLocaleString()}</td>
                  <td className="p-3">{i.status}</td>
                  <td className="p-3 text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline" onClick={async () => { const datetime = prompt('New datetime ISO:'); if (datetime) { await rescheduleInspection(i.id, { datetime }); load() } }}>Reschedule</Button>
                      <Button size="sm" variant="destructive" onClick={async () => { await cancelInspection(i.id); load() }}>Cancel</Button>
                    </div>
                  </td>
                </tr>
              ))}
              {inspections.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-muted-foreground">No inspections</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
