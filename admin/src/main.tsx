import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Provider } from 'react-redux'
import { store } from './app/store'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import App from './App'
import Login from './pages/auth/Login'
import DashboardLayout from './pages/_layout/DashboardLayout'
import Dashboard from './pages/dashboard/Dashboard'
import Properties from './pages/properties/Properties'
import UsersPartners from './pages/users/UsersPartners'
import Wallet from './pages/wallet/Wallet'
import Inspections from './pages/inspections/Inspections'
import Reports from './pages/reports/Reports'
import Settings from './pages/settings/Settings'
import Notifications from './pages/notifications/Notifications'

const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/login', element: <Login /> },
  {
    path: '/',
    element: <DashboardLayout />,
    children: [
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/properties', element: <Properties /> },
      { path: '/users-partners', element: <UsersPartners /> },
      { path: '/wallet', element: <Wallet /> },
      { path: '/inspections', element: <Inspections /> },
      { path: '/reports', element: <Reports /> },
      { path: '/settings', element: <Settings /> },
      { path: '/notifications', element: <Notifications /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
)
