import { api } from './api'

export const feeApi = {
  getStudentFees: () => api.get('/student/fees'),
  getPaymentHistory: () => api.get('/student/payments'),
  createPayment: (payload) => api.post('/student/payments', payload),
  getAdminFees: (params) => api.get('/admin/fees', { params }),
  updateFeeRecord: (id, payload) => api.put(`/admin/fees/${id}`, payload),
}
