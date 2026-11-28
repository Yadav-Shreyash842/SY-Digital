import { apiClient } from './apiClient'

export const auditService = {
  list: async (params = {}) => {
    const res = await apiClient.get('/api/admin/audit-logs', { params })
    return res?.data?.data
  },
  stats: async () => {
    const res = await apiClient.get('/api/admin/audit-logs/stats')
    return res?.data?.data
  },
  getById: async (id) => {
    const res = await apiClient.get(`/api/admin/audit-logs/${id}`)
    return res?.data?.data
  },
}

export default auditService
