import axios from 'axios';
import { logout } from './auth';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers ?? {};
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

export default api;

// 401 처리: 인증 만료/실패시에만 로그인으로 보냄
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status;
    if (status === 401) {
      logout();
      if (!location.pathname.startsWith('/login')) {
        location.assign('/login');
      }
    }
    return Promise.reject(err);
  }
);



