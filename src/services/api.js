import axios from 'axios';

// Axios instance for JSONPlaceholder
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
});

// Get all users
export async function getUsers() {
  const res = await api.get('/users');
  return res.data;
}

// Get single user by id
export async function getUser(id) {
  const res = await api.get(`/users/${id}`);
  return res.data;
}

// Create user (JSONPlaceholder will return the posted object, with an id)
export async function createUser(data) {
  const res = await api.post('/users', data);
  return res.data;
}

// Update user
export async function updateUser(id, data) {
  const res = await api.put(`/users/${id}`, data);
  return res.data;
}

// Delete user
export async function deleteUser(id) {
  const res = await api.delete(`/users/${id}`);
  return res.data;
}
