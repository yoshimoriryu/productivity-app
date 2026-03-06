import api from './client'

// Auth
export const authApi = {
  register: (email, password) =>
    api.post('/auth/register', { email, password }),

  login: async (email, password) => {
    const form = new URLSearchParams()
    form.append('username', email)
    form.append('password', password)
    const res = await api.post('/auth/login', form, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    })
    return res.data
  },

  me: () => api.get('/auth/me').then((r) => r.data),
}

// Sessions
export const sessionsApi = {
  list: () => api.get('/sessions').then((r) => r.data),
  create: (data) => api.post('/sessions', data).then((r) => r.data),
  update: (id, data) => api.put(`/sessions/${id}`, data).then((r) => r.data),
  delete: (id) => api.delete(`/sessions/${id}`),
}

// Jobs
export const jobsApi = {
  list: (status) =>
    api.get('/jobs', { params: status ? { status } : {} }).then((r) => r.data),
  create: (data) => api.post('/jobs', data).then((r) => r.data),
  update: (id, data) => api.put(`/jobs/${id}`, data).then((r) => r.data),
  delete: (id) => api.delete(`/jobs/${id}`),
}

// Reminders
export const remindersApi = {
  list: () => api.get('/reminders').then((r) => r.data),
  create: (data) => api.post('/reminders', data).then((r) => r.data),
}