import axios from 'axios';
import { mockRequest } from './mockApi';

const RAW_URL = import.meta.env.VITE_API_URL || '';

// Use mock if URL is missing, a placeholder, or localhost (in non-local environments)
const IS_PLACEHOLDER =
  !RAW_URL ||
  RAW_URL.includes('YOUR-APP-NAME') ||
  RAW_URL.includes('your-app-name') ||
  RAW_URL.includes('placeholder');

const BASE_URL = IS_PLACEHOLDER ? 'http://localhost:5000/api' : RAW_URL;

// ─── Axios instance (used for real backend) ───────────────────────────────────
const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Attach stored token on init
const storedToken = localStorage.getItem('token');
if (storedToken) api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;

// Response interceptor for auth errors
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      if (window.location.pathname !== '/login') window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── Mock-aware wrapper ───────────────────────────────────────────────────────
// When IS_PLACEHOLDER, every call goes through the client-side mock instead of
// making a real network request (eliminates CORS errors on Firebase hosting).
if (IS_PLACEHOLDER) {
  ['get', 'post', 'put', 'delete', 'patch'].forEach(method => {
    const original = api[method].bind(api);
    api[method] = async (url, dataOrConfig, config) => {
      const data = method === 'get' || method === 'delete' ? undefined : dataOrConfig;
      const headers = { ...api.defaults.headers.common };
      try {
        const result = await mockRequest(method.toUpperCase(), url, data, headers);
        if (result.status >= 400) {
          const error = new Error(result.data?.message || 'Request failed');
          error.response = result;
          throw error;
        }
        return { data: result.data, status: result.status };
      } catch (err) {
        if (err.response) throw err; // already formatted
        throw err;
      }
    };
  });

  console.info('[API] Running in demo mode — using client-side mock data.');
}

export default api;
