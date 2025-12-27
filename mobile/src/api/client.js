import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token interceptor
api.interceptors.request.use((config) => {
  // Get token from AsyncStorage in real app
  // For now, just return config
  return config;
});

export default api;
