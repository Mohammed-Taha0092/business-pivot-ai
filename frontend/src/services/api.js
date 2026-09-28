import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
  timeout: 15000,
})

export const getHealth = () => api.get('/health').then(r => r.data)

export const getOverview = () => api.get('/dashboard/overview').then(r => r.data)
export const getDataSummary = () => api.get('/data/summary').then(r => r.data)
export const getDataSample = (limit = 20) => api.get(`/data/sample?limit=${limit}`).then(r => r.data)
export const uploadData = file => {
  const form = new FormData()
  form.append('file', file)
  return api.post('/data/upload', form).then(r => r.data)
}
export const predictRevenue = marketing_spend => api.post('/prediction/revenue', { marketing_spend }).then(r => r.data)
export const getRegressionMetrics = () => api.get('/prediction/metrics').then(r => r.data)
export const classifyRisk = payload => api.post('/classification/risk', payload).then(r => r.data)
export const getClassificationMetrics = () => api.get('/classification/metrics').then(r => r.data)
export const getSegments = () => api.get('/clustering/summary').then(r => r.data)
export const getCustomers = (limit = 300) => api.get(`/clustering/customers?limit=${limit}`).then(r => r.data)
export const optimizeBudget = total_budget => api.post('/optimization/budget', { total_budget }).then(r => r.data)
export const runReasoning = payload => api.post('/reasoning/forward-chain', payload).then(r => r.data)
export const askAssistant = question => api.post('/assistant/ask', { question }).then(r => r.data)

export default api
