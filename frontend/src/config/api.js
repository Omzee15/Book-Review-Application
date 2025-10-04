// API configuration for different environments
const API_CONFIG = {
  development: 'http://localhost:5000/api',
  production: process.env.REACT_APP_API_URL || 'https://your-backend-url.railway.app/api'
};

export const API_BASE_URL = API_CONFIG[process.env.NODE_ENV] || API_CONFIG.development;

export default API_BASE_URL;