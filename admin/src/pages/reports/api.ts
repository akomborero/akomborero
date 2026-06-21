import api from '../../lib/axios'

export async function fetchReports(params?: Record<string, any>) {
  const res = await api.get('/api/v1/reports/', { params })
  return res.data
}
