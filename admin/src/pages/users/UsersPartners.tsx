import { useEffect, useState } from 'react'
import { fetchUsers, updateUser, deleteUser, fetchPartners, approvePartner, rejectPartner } from './api'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'

export default function UsersPartners() {
  const [users, setUsers] = useState<any[]>([])
  const [partners, setPartners] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [roleFilter, setRoleFilter] = useState<'tenant' | 'landlord' | ''>('')

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const [u, p] = await Promise.all([
        fetchUsers(roleFilter ? { role: roleFilter } : undefined),
        fetchPartners(),
      ])
      setUsers(u)
      setPartners(p)
    } catch (e: any) {
      setError(e?.response?.data?.detail || 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleFilter])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-2">
        <div className="w-60">
          <Input placeholder="Filter role: tenant or landlord" value={roleFilter}
            onChange={(e) => setRoleFilter((e.target.value as any) || '')} />
        </div>
        <Button onClick={load}>Reload</Button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div className="text-destructive">{error}</div>}

      {!loading && !error && (
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="mb-2 text-sm font-medium text-muted-foreground">Users</div>
            <div className="overflow-hidden rounded-xl border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-left">
                  <tr>
                    <th className="p-3 font-medium">Name</th>
                    <th className="p-3 font-medium">Email</th>
                    <th className="p-3 font-medium">Role</th>
                    <th className="p-3 font-medium">Phone</th>
                    <th className="p-3 font-medium">Status</th>
                    <th className="p-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-t">
                      <td className="p-3">{u.name}</td>
                      <td className="p-3">{u.email}</td>
                      <td className="p-3">{u.role}</td>
                      <td className="p-3">{u.phone || '-'}</td>
                      <td className="p-3">{u.status || '-'}</td>
                      <td className="p-3 text-right">
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="outline" onClick={async () => { await updateUser(u.id, { status: 'active' }); load() }}>Activate</Button>
                          <Button size="sm" variant="destructive" onClick={async () => { await deleteUser(u.id); load() }}>Delete</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-6 text-center text-muted-foreground">No users found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="mb-2 text-sm font-medium text-muted-foreground">Partners</div>
            <div className="overflow-hidden rounded-xl border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-left">
                  <tr>
                    <th className="p-3 font-medium">Name</th>
                    <th className="p-3 font-medium">Email</th>
                    <th className="p-3 font-medium">Status</th>
                    <th className="p-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {partners.map((p) => (
                    <tr key={p.id} className="border-t">
                      <td className="p-3">{p.name}</td>
                      <td className="p-3">{p.email}</td>
                      <td className="p-3">{p.status || '-'}</td>
                      <td className="p-3 text-right">
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="outline" onClick={async () => { await approvePartner(p.id); load() }}>Approve</Button>
                          <Button size="sm" variant="destructive" onClick={async () => { await rejectPartner(p.id); load() }}>Reject</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {partners.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-6 text-center text-muted-foreground">No partners found</td>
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
