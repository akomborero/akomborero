import { useEffect, useState } from 'react'
import { fetchNotifications, markNotification } from './api'
import { Button } from '../../components/ui/button'

export default function Notifications() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchNotifications()
      setItems(data)
    } catch (e: any) {
      setError(e?.response?.data?.detail || 'Failed to load notifications')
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
        <div className="space-y-2">
          {items.map((n) => (
            <div key={n.id} className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <div className="text-sm font-medium">{n.title || 'Notification'}</div>
                <div className="text-xs text-muted-foreground">{n.body || n.message}</div>
              </div>
              <div className="flex gap-2">
                {n.read ? (
                  <Button size="sm" variant="outline" onClick={async () => { await markNotification(n.id, false); load() }}>Mark unread</Button>
                ) : (
                  <Button size="sm" onClick={async () => { await markNotification(n.id, true); load() }}>Mark read</Button>
                )}
              </div>
            </div>
          ))}
          {items.length === 0 && <div className="text-center text-sm text-muted-foreground">No notifications</div>}
        </div>
      )}
    </div>
  )
}
