import axiosClient from './axiosClient.js';

export async function register(fields) {
  const { name, email, password, age } = fields;
  return (await axiosClient.post('/auth/register', { name, email, password, age }, {
    skipSessionExpiry: true,
  })).data;
}

export async function login(fields) {
  return (await axiosClient.post('/auth/login', fields, { skipSessionExpiry: true })).data.data;
}

export async function me({ initial = false, signal } = {}) {
  return (await axiosClient.get('/auth/me', { skipSessionExpiry: initial, signal })).data.data;
}

export async function logout() {
  await axiosClient.post('/auth/logout', undefined, { skipSessionExpiry: true });
}
