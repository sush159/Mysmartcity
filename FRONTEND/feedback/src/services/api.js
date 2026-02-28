const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function authHeaders() {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

async function handleResponse(res) {
  if (res.status === 401 || res.status === 403) {
    localStorage.removeItem('token');
    window.location.reload();
    throw new Error('Unauthorized');
  }
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || 'Request failed');
  }
  return res.json();
}

export async function fetchUsers() {
  const res = await fetch(`${API_BASE}/users`, {
    headers: authHeaders(),
  });
  return handleResponse(res);
}

export async function fetchFeedback(filters = {}) {
  const url = new URL(`${API_BASE}/feedback`);
  Object.entries(filters).forEach(([k,v]) => {
    if (v) url.searchParams.append(k, v);
  });
  const res = await fetch(url.toString(), {
    headers: authHeaders(),
  });
  return handleResponse(res);
}

export async function createFeedback(title, description, category, location, rating) {
  const res = await fetch(`${API_BASE}/feedback`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ title, description, category, location, rating }),
  });
  return handleResponse(res);
}

export async function fetchAdminStats() {
  const res = await fetch(`${API_BASE}/admin/dashboard/stats`, {
    headers: authHeaders(),
  });
  return handleResponse(res);
}

export async function updateFeedback(id, data) {
  const res = await fetch(`${API_BASE}/feedback/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function login(email, password) {
  const res = await fetch(`${API_BASE}/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse(res);
}

export async function register(name, email, password, role = 'user', secret) {
  const body = { name, email, password, role };
  if (role === 'admin') body.secret = secret;
  const res = await fetch(`${API_BASE}/users/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return handleResponse(res);
}
