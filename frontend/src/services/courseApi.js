import { api } from './api'

export const courseApi = {
  getCourses: (params) => api.get('/courses', { params }),
  getCourse: (id) => api.get(`/courses/${id}`),
  createCourse: (payload) => api.post('/admin/courses', payload),
  updateCourse: (id, payload) => api.put(`/admin/courses/${id}`, payload),
  removeCourse: (id) => api.delete(`/admin/courses/${id}`),
}
