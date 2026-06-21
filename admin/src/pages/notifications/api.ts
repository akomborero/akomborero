import api from '../../lib/axios'

export async function fetchNotifications(params?: Record<string, any>) {
  const res = await api.get('/api/v1/notifications/', { params })
  return res.data
}

export async function markNotification(id: number, read: boolean) {
  const res = await api.post(`/api/v1/notifications/${id}/${read ? 'read' : 'unread'}/`)
  return res.data
}
