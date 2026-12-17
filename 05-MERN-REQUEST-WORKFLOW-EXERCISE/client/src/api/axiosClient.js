import axios from 'axios';

export const api = axios.create({ baseURL: '/api', withCredentials: true });

export function handleUnauthorized(callback) {
  const id = api.interceptors.response.use(undefined, error => {
    if (error.response?.status === 401 && !error.config?.ignoreSession) callback();
    return Promise.reject(error);
  });
  return () => api.interceptors.response.eject(id);
}
