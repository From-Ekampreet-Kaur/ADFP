import { api } from './api'

export const studentApi = {
  getDashboard: () => api.get('/student/dashboard'),
  getProfile: () => api.get('/student/profile'),
  updateProfile: (payload) => api.put('/student/profile', payload),
  getAdmission: () => api.get('/student/admission'),
  saveAdmission: (payload) => api.post('/student/admission', payload),
  getApplicationStatus: () => api.get('/student/application-status'),
  getSupportTickets: () => api.get('/student/support'),
  createSupportTicket: (payload) => api.post('/student/support', payload),
}
