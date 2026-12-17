import { api } from './axiosClient.js';

const publicCall = { ignoreSession: true };
export const register = fields => api.post('/auth/register', fields, publicCall);
export const login = fields => api.post('/auth/login', fields, publicCall);
export const logout = () => api.post('/auth/logout', null, publicCall);
export const me = (options = {}) => api.get('/auth/me', options);
