import { useEffect, useState } from 'react'
import api from '../../lib/axios'
import { CardStats } from './components/CardStats'
import { RevenueChart } from './components/RevenueChart'

interface DashboardStats {
  total_tenants: number
  total_landlords: number
  total_properties: number
  wallet_balance: number
  pending_approvals: number
  revenue_trend?: Array<{ date: string; amount: number }>
  user_growth?: Array<{ date: string; users: number }>
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    api
      .get('/admin/dashboard/')
      .then((res) => {
        if (!mounted) return
        setStats(res.data)
      })
      .catch((e) => setError(e?.response?.data?.detail || 'Failed to load dashboard'))
      .finally(() => setLoading(false))
    return () => {
      mounted = false
    }
  }, [])

  if (loading) return <div>Loading...</div>
  if (error) return <div className="text-destructive">{error}</div>
  if (!stats) return <div>No data</div>

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <CardStats title="Tenants" value={stats.total_tenants} />
        <CardStats title="Landlords" value={stats.total_landlords} />
        <CardStats title="Properties" value={stats.total_properties} />
        <CardStats title="Wallet" value={stats.wallet_balance} format="currency" />
        <CardStats title="Pending" value={stats.pending_approvals} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <RevenueChart data={stats.revenue_trend || []} title="Revenue trend" />
        <RevenueChart data={(stats.user_growth || []).map((d) => ({ date: d.date, amount: d.users }))} title="User growth" />
      </div>
    </div>
  )
}
