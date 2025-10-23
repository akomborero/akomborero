import { useEffect, useMemo, useState } from 'react'
import { adjustBalance, fetchTransactions, fetchWallets } from './api'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'

export default function Wallet() {
  const [wallets, setWallets] = useState<any[]>([])
  const [transactions, setTransactions] = useState<any[]>([])
  const [filters, setFilters] = useState({ q: '', status: '', type: '', start: '', end: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const [w, t] = await Promise.all([
        fetchWallets(),
        fetchTransactions({ status: filters.status, type: filters.type, start: filters.start, end: filters.end }),
      ])
      setWallets(w)
      setTransactions(t)
    } catch (e: any) {
      setError(e?.response?.data?.detail || 'Failed to load wallets/transactions')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const totals = useMemo(() => {
    const inflow = transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0)
    const outflow = transactions.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0)
    const balance = wallets.reduce((s, w) => s + (w.balance || 0), 0)
    return { inflow, outflow, balance }
  }, [transactions, wallets])

  async function handleAdjust(id: number) {
    const amount = Number(prompt('Amount (+/-):') || '0')
    if (!amount) return
    await adjustBalance(id, { amount })
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-4">
          <div className="text-xs uppercase text-muted-foreground">Total inflow</div>
          <div className="mt-2 text-2xl font-semibold">{new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(totals.inflow)}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs uppercase text-muted-foreground">Total outflow</div>
          <div className="mt-2 text-2xl font-semibold">{new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(Math.abs(totals.outflow))}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs uppercase text-muted-foreground">Current balance</div>
          <div className="mt-2 text-2xl font-semibold">{new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(totals.balance)}</div>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-2">
        <Input className="w-48" placeholder="Status" value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))} />
        <Input className="w-48" placeholder="Type" value={filters.type} onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))} />
        <Input className="w-48" placeholder="Start date" value={filters.start} onChange={(e) => setFilters((f) => ({ ...f, start: e.target.value }))} />
        <Input className="w-48" placeholder="End date" value={filters.end} onChange={(e) => setFilters((f) => ({ ...f, end: e.target.value }))} />
        <Button onClick={load}>Apply Filters</Button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div className="text-destructive">{error}</div>}

      {!loading && !error && (
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="mb-2 text-sm font-medium text-muted-foreground">Wallets</div>
            <div className="overflow-hidden rounded-xl border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-left">
                  <tr>
                    <th className="p-3 font-medium">User</th>
                    <th className="p-3 font-medium">Balance</th>
                    <th className="p-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {wallets.map((w) => (
                    <tr key={w.id} className="border-t">
                      <td className="p-3">{w.user?.name || w.user?.email || w.user_id}</td>
                      <td className="p-3">{new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(w.balance || 0)}</td>
                      <td className="p-3 text-right"><Button size="sm" onClick={() => handleAdjust(w.id)}>Adjust</Button></td>
                    </tr>
                  ))}
                  {wallets.length === 0 && (
                    <tr>
                      <td colSpan={3} className="p-6 text-center text-muted-foreground">No wallets</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="mb-2 text-sm font-medium text-muted-foreground">Transactions</div>
            <div className="overflow-hidden rounded-xl border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-left">
                  <tr>
                    <th className="p-3 font-medium">Date</th>
                    <th className="p-3 font-medium">Type</th>
                    <th className="p-3 font-medium">Amount</th>
                    <th className="p-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((t) => (
                    <tr key={t.id} className="border-t">
                      <td className="p-3">{new Date(t.created_at || t.date).toLocaleString()}</td>
                      <td className="p-3">{t.type}</td>
                      <td className="p-3">{new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(t.amount)}</td>
                      <td className="p-3">{t.status}</td>
                    </tr>
                  ))}
                  {transactions.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-6 text-center text-muted-foreground">No transactions</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
