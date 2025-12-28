import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Intercepteur pour nettoyer les réponses qui contiennent du HTML
api.interceptors.response.use(
  (response) => {
    // Si la réponse est une string et contient du HTML, essayer de parser le JSON
    if (typeof response.data === 'string') {
      try {
        // Nettoyer le HTML avant le JSON
        const cleaned = response.data.replace(/^[\s\S]*?(\[|{)/, '$1')
        response.data = JSON.parse(cleaned)
      } catch (e) {
        console.warn('Erreur lors du parsing de la réponse:', e)
      }
    }
    return response
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Membres
export const membresApi = {
  getAll: () => api.get('/membres'),
  getById: (id) => api.get(`/membres/${id}`),
  create: (data) => api.post('/membres', data),
  update: (id, data) => api.put(`/membres/${id}`, data),
  delete: (id) => api.delete(`/membres/${id}`),
}

// Événements
export const evenementsApi = {
  getAll: (params) => api.get('/evenements', { params }),
  getById: (id) => api.get(`/evenements/${id}`),
  create: (data) => api.post('/evenements', data),
  update: (id, data) => api.put(`/evenements/${id}`, data),
  delete: (id) => api.delete(`/evenements/${id}`),
}

// Formations
export const formationsApi = {
  getAll: () => api.get('/formations'),
  getById: (id) => api.get(`/formations/${id}`),
  create: (data) => api.post('/formations', data),
  update: (id, data) => api.put(`/formations/${id}`, data),
  delete: (id) => api.delete(`/formations/${id}`),
}

// Budgets
export const budgetsApi = {
  getAll: (params) => api.get('/budgets', { params }),
  getById: (id) => api.get(`/budgets/${id}`),
  create: (data) => api.post('/budgets', data),
  update: (id, data) => api.put(`/budgets/${id}`, data),
  delete: (id) => api.delete(`/budgets/${id}`),
}

// Feedbacks
export const feedbacksApi = {
  getAll: (params) => api.get('/feedbacks', { params }),
  getById: (id) => api.get(`/feedbacks/${id}`),
  create: (data) => api.post('/feedbacks', data),
  update: (id, data) => api.put(`/feedbacks/${id}`, data),
  delete: (id) => api.delete(`/feedbacks/${id}`),
}

// Engagements
export const engagementsApi = {
  getAll: (params) => api.get('/engagements', { params }),
  getById: (id) => api.get(`/engagements/${id}`),
  create: (data) => api.post('/engagements', data),
  update: (id, data) => api.put(`/engagements/${id}`, data),
  delete: (id) => api.delete(`/engagements/${id}`),
}

// Ressources
export const ressourcesApi = {
  getAll: (params) => api.get('/ressources', { params }),
  getById: (id) => api.get(`/ressources/${id}`),
  create: (data) => api.post('/ressources', data),
  update: (id, data) => api.put(`/ressources/${id}`, data),
  delete: (id) => api.delete(`/ressources/${id}`),
}

// SWOT
export const swotApi = {
  getAll: (params) => api.get('/swot', { params }),
  getById: (id) => api.get(`/swot/${id}`),
  create: (data) => api.post('/swot', data),
  update: (id, data) => api.put(`/swot/${id}`, data),
  delete: (id) => api.delete(`/swot/${id}`),
}

// KPI
export const kpiApi = {
  getDashboard: () => api.get('/kpi'),
}

export default api

