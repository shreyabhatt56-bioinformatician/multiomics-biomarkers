import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL,
  timeout: 10000,
});

export const projectsApi = {
  getProjects: () => api.get('/projects'),
  createProject: (data: { name: string; description?: string }) => api.post('/projects', data),
};