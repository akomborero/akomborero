import { Outlet, Navigate, NavLink, useLocation } from 'react-router-dom'
import { useAppSelector } from '../../app/store'
import { Bell, Home, Building2, Users, Wallet as WalletIcon, FileText, Settings as SettingsIcon, CalendarCheck, LogOut, Search } from 'lucide-react'
import { useAppDispatch } from '../../app/store'
import { logout } from '../../features/auth/authSlice'
import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/button'

function useIsAuthedAdmin() {
  const { accessToken, userRole } = useAppSelector((s) => s.auth)
  return Boolean(accessToken && userRole === 'admin')
}

export default function DashboardLayout() {
  const isAuthedAdmin = useIsAuthedAdmin()
  const location = useLocation()
  const [dark, setDark] = useState(false)
  const dispatch = useAppDispatch()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  if (!isAuthedAdmin) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed inset-y-0 left-0 hidden w-64 border-r bg-card p-4 md:block">
        <div className="mb-8 text-xl font-semibold">Habinest Admin</div>
        <nav className="space-y-1">
          <NavItem to="/dashboard" icon={<Home className="h-4 w-4" />}>Dashboard</NavItem>
          <NavItem to="/properties" icon={<Building2 className="h-4 w-4" />}>Properties</NavItem>
          <NavItem to="/users-partners" icon={<Users className="h-4 w-4" />}>Users & Partners</NavItem>
          <NavItem to="/wallet" icon={<WalletIcon className="h-4 w-4" />}>Wallet & Transactions</NavItem>
          <NavItem to="/inspections" icon={<CalendarCheck className="h-4 w-4" />}>Inspections</NavItem>
          <NavItem to="/reports" icon={<FileText className="h-4 w-4" />}>Reports</NavItem>
          <NavItem to="/settings" icon={<SettingsIcon className="h-4 w-4" />}>Settings</NavItem>
          <NavItem to="/notifications" icon={<Bell className="h-4 w-4" />}>Notifications</NavItem>
        </nav>
      </div>

      <div className="md:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/70 px-4 backdrop-blur">
          <div className="flex items-center gap-2">
            <div className="md:hidden">{/* mobile menu toggle could go here */}</div>
            <div className="relative">
              <input className="h-10 w-[240px] rounded-md border bg-background px-3 text-sm" placeholder="Search..." />
              <Search className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="rounded-full" onClick={() => setDark((d) => !d)}>{dark ? 'Light' : 'Dark'}</Button>
            <Button variant="ghost" className="relative rounded-full">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1 top-1 block h-2 w-2 rounded-full bg-primary" />
            </Button>
            <div className="ml-2 h-8 w-8 rounded-full bg-secondary" />
            <Button
              variant="outline"
              size="sm"
              className="ml-2"
              onClick={() => dispatch(logout())}
            >
              <LogOut className="mr-2 h-4 w-4" />Logout
            </Button>
          </div>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function NavItem({ to, icon, children }: { to: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 rounded-md px-3 py-2 text-sm ${isActive ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`
      }
    >
      {icon}
      <span>{children}</span>
    </NavLink>
  )
}
