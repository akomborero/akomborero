import api from '../../lib/axios'

export async function fetchWallets(params?: Record<string, any>) {
  const res = await api.get('/wallet/wallets/', { params })
  return res.data
}

export async function fetchTransactions(params?: Record<string, any>) {
  const res = await api.get('/wallet/transactions/', { params })
  return res.data
}

export async function adjustBalance(id: number, payload: { amount: number; reason?: string }) {
  const res = await api.post(`/wallet/wallets/${id}/adjust/`, payload)
  return res.data
}
