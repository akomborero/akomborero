import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import api from '../../lib/axios'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { useState } from 'react'

const ProfileSchema = Yup.object({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid').required('Required'),
})

const PasswordSchema = Yup.object({
  current_password: Yup.string().required('Required'),
  new_password: Yup.string().min(6, 'Too short').required('Required'),
})

const PricingSchema = Yup.object({
  monthly_fee: Yup.number().min(0).required('Required'),
  commission_percent: Yup.number().min(0).max(100).required('Required'),
})

export default function Settings() {
  const [message, setMessage] = useState<string | null>(null)

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="card p-4">
        <div className="mb-4 text-sm font-medium text-muted-foreground">Profile</div>
        <Formik
          initialValues={{ name: '', email: '' }}
          validationSchema={ProfileSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setMessage(null)
            try {
              await api.patch('/api/v1/profile/me/', values)
              setMessage('Profile updated')
            } finally {
              setSubmitting(false)
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-3">
              <div>
                <Label htmlFor="name">Name</Label>
                <Field as={Input} id="name" name="name" />
                <div className="text-xs text-destructive"><ErrorMessage name="name" /></div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Field as={Input} id="email" name="email" type="email" />
                <div className="text-xs text-destructive"><ErrorMessage name="email" /></div>
              </div>
              <Button type="submit" disabled={isSubmitting}>Save</Button>
              {message && <div className="text-xs text-muted-foreground">{message}</div>}
            </Form>
          )}
        </Formik>
      </div>

      <div className="card p-4">
        <div className="mb-4 text-sm font-medium text-muted-foreground">Password reset</div>
        <Formik
          initialValues={{ current_password: '', new_password: '' }}
          validationSchema={PasswordSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setMessage(null)
            try {
              await api.post('/api/v1/auth/password-reset/', values)
              setMessage('Password updated')
            } finally {
              setSubmitting(false)
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-3">
              <div>
                <Label htmlFor="current_password">Current password</Label>
                <Field as={Input} id="current_password" name="current_password" type="password" />
                <div className="text-xs text-destructive"><ErrorMessage name="current_password" /></div>
              </div>
              <div>
                <Label htmlFor="new_password">New password</Label>
                <Field as={Input} id="new_password" name="new_password" type="password" />
                <div className="text-xs text-destructive"><ErrorMessage name="new_password" /></div>
              </div>
              <Button type="submit" disabled={isSubmitting}>Update</Button>
              {message && <div className="text-xs text-muted-foreground">{message}</div>}
            </Form>
          )}
        </Formik>
      </div>

      <div className="card p-4 md:col-span-2">
        <div className="mb-4 text-sm font-medium text-muted-foreground">Pricing & Commission</div>
        <Formik
          initialValues={{ monthly_fee: 0, commission_percent: 10 }}
          validationSchema={PricingSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setMessage(null)
            try {
              await api.post('/api/v1/settings/pricing/', values)
              setMessage('Pricing updated')
            } finally {
              setSubmitting(false)
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="grid gap-4 md:grid-cols-3">
              <div>
                <Label htmlFor="monthly_fee">Monthly fee</Label>
                <Field as={Input} id="monthly_fee" name="monthly_fee" type="number" />
                <div className="text-xs text-destructive"><ErrorMessage name="monthly_fee" /></div>
              </div>
              <div>
                <Label htmlFor="commission_percent">Commission %</Label>
                <Field as={Input} id="commission_percent" name="commission_percent" type="number" />
                <div className="text-xs text-destructive"><ErrorMessage name="commission_percent" /></div>
              </div>
              <div className="flex items-end">
                <Button type="submit" disabled={isSubmitting}>Save</Button>
              </div>
              {message && <div className="text-xs text-muted-foreground md:col-span-3">{message}</div>}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  )
}
