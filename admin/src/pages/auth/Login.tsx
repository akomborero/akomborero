import { useState } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { setCredentials } from '../../features/auth/authSlice'
import api from '../../lib/axios'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

const LoginSchema = Yup.object({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Too short').required('Required'),
})

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation() as any
  const dispatch = useAppDispatch()
  const { accessToken } = useAppSelector((s) => s.auth)
  const [error, setError] = useState<string | null>(null)

  if (accessToken) return <Navigate to={location.state?.from?.pathname || '/dashboard'} replace />

  async function handleLogin(values: { email: string; password: string }) {
    setError(null)
    try {
      const res = await api.post('/api/v1/auth/login/', values)
      // Assuming response contains tokens and role
      const { access, refresh, role } = res.data
      dispatch(setCredentials({ accessToken: access, refreshToken: refresh, userRole: role }))
      navigate('/dashboard', { replace: true })
    } catch (e: any) {
      setError(e?.response?.data?.detail || 'Login failed')
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <div className="hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1505692794403-34d4982bd1bf?q=80&w=1600&auto=format&fit=crop"
          alt="Real estate"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <h1 className="mb-2 text-2xl font-semibold tracking-tight">Habinest Admin</h1>
          <p className="mb-6 text-sm text-muted-foreground">Sign in to manage the platform</p>

          <Formik initialValues={{ email: '', password: '' }} validationSchema={LoginSchema} onSubmit={handleLogin}>
            {({ isSubmitting }) => (
              <Form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Field as={Input} id="email" name="email" type="email" placeholder="you@company.com" />
                  <div className="text-xs text-destructive">
                    <ErrorMessage name="email" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Field as={Input} id="password" name="password" type="password" placeholder="••••••••" />
                  <div className="text-xs text-destructive">
                    <ErrorMessage name="password" />
                  </div>
                </div>
                {error && <div className="text-sm text-destructive">{error}</div>}
                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? 'Signing in...' : 'Sign in'}
                </Button>
              </Form>
            )}
          </Formik>

          <div className="mt-6 text-center text-xs text-muted-foreground">
            By signing in you agree to our terms and policies.
          </div>
        </div>
      </div>
    </div>
  )
}
