import api from '../../lib/axios'

export async function fetchUsers(params?: Record<string, any>) {
  const res = await api.get('/api/v1/profile/', { params })
  return res.data
}

export async function updateUser(id: number, payload: Record<string, any>) {
  const res = await api.patch(`/api/v1/profile/${id}/`, payload)
  return res.data
}

export async function deleteUser(id: number) {
  const res = await api.delete(`/api/v1/profile/${id}/`)
  return res.data
}

export async function fetchPartners(params?: Record<string, any>) {
  const res = await api.get('/api/v1/partners/', { params })
  return res.data
}

export async function approvePartner(id: number) {
  const res = await api.post(`/api/v1/partners/${id}/approve/`)
  return res.data
}

export async function rejectPartner(id: number) {
  const res = await api.post(`/api/v1/partners/${id}/reject/`)
  return res.data
}
