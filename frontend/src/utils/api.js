const BASE_URL = 'http://localhost:8000/api';

function getToken() {
  return localStorage.getItem('phishguard_token');
}

async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
  
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: 'Request failed' }));
    throw new Error(error.detail || 'Request failed');
  }

  return res.json();
}

export const api = {
  // Auth
  register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),

  // User
  getMe: () => request('/users/me'),
  getMySimulations: () => request('/users/me/simulations'),

  // Simulations
  startSimulation: () => request('/simulations/start', { method: 'POST' }),
  submitAction: (data) => request('/simulations/action', { method: 'POST', body: JSON.stringify(data) }),
  analyzeEmail: (subject, body, sender) =>
    request(`/simulations/analyze?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}&sender=${encodeURIComponent(sender)}`),

  // Leaderboard
  getLeaderboard: () => request('/leaderboard/'),

  // Admin
  getAdminStats: () => request('/admin/stats'),
  getAllUsers: () => request('/admin/users'),
  updateUser: (id, data) => request(`/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteUser: (id) => request(`/admin/users/${id}`, { method: 'DELETE' }),
};
