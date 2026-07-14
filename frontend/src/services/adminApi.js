import { api } from './api'

export const adminApi = {
  getDashboard: () => api.get('/admin/dashboard'),
  getStudents: (params) => api.get('/admin/students', { params }),
  updateStudent: (id, payload) => api.put(`/admin/students/${id}`, payload),
  getAdmissions: (params) => api.get('/admin/admissions', { params }),
  updateAdmission: (id, payload) => api.put(`/admin/admissions/${id}`, payload),
  getReports: () => api.get('/admin/reports'),
  getDocuments: () => api.get('/admin/documents'),
  verifyDocument: (id, payload) => api.put(`/admin/documents/${id}`, payload),
  sendNotification: (payload) => api.post('/admin/notifications', payload),
}
