import axios from 'axios';

const axiosClient = axios.create({ baseURL: '/api', withCredentials: true });

export function subscribeToUnauthorized(onUnauthorized) {
  const interceptor = axiosClient.interceptors.response.use(
    response => response,
    error => {
      if (error.response?.status === 401 && !error.config?.skipSessionExpiry) {
        onUnauthorized();
      }
      return Promise.reject(error);
    },
  );
  return () => axiosClient.interceptors.response.eject(interceptor);
}

export default axiosClient;
