import axios from 'axios'

const api = axios.create({
  baseURL: 'https://www.thecocktaildb.com/api/json/v1/1/',
  timeout: 10000,
})

// Optional: response interceptor for logging
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.message)
    return Promise.reject(error)
  }
)

export default api