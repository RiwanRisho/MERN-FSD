import { api } from './axiosClient.js';

const path = id => '/requests/' + encodeURIComponent(id);
export const mine = signal => api.get('/requests/my', { signal });
export const all = signal => api.get('/requests', { signal });
export const read = (id, signal) => api.get(path(id), { signal });
export const create = fields => api.post('/requests', fields);
export const edit = (id, fields) => api.patch(path(id), fields);
export const submit = id => api.patch(path(id) + '/submit');
export const discard = id => api.delete(path(id));
export const cancel = id => api.patch(path(id) + '/cancel');
export const decide = (id, fields) => api.patch(path(id) + '/status', fields);
