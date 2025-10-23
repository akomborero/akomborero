import api from '../../lib/axios'

export interface Listing {
  id: number
  title: string
  location: string
  price: number
  status: string
  agent?: string
}

export async function fetchListings(params?: Record<string, any>) {
  const res = await api.get('/api/v1/apart/listings/', { params })
  return res.data as Listing[]
}

export async function approveListing(id: number) {
  const res = await api.patch(`/api/v1/apart/listings/${id}/approve/`)
  return res.data
}

export async function fetchListingDetails(id: number) {
  const res = await api.get(`/api/v1/apart/listings/${id}/`)
  return res.data
}
