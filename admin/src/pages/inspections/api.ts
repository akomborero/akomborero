import api from '../../lib/axios'

export async function fetchInspections(params?: Record<string, any>) {
  const res = await api.get('/api/v1/inspections/', { params })
  return res.data
}

export async function rescheduleInspection(id: number, payload: { datetime: string }) {
  const res = await api.post(`/api/v1/inspections/${id}/reschedule/`, payload)
  return res.data
}

export async function cancelInspection(id: number) {
  const res = await api.post(`/api/v1/inspections/${id}/cancel/`)
  return res.data
}
