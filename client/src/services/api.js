const API_URL = import.meta.env.VITE_API_URL || "/api";

export async function api(path, options = {}) {
  const token = localStorage.getItem("resumeToken");
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}

export const authApi = {
  login: (email, password) => api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  register: (name, email, password) => api("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) }),
  getMe: () => api("/auth/me")
};

export const resumeApi = {
  list: () => api("/resumes"),
  create: (title, data) => api("/resumes", { method: "POST", body: JSON.stringify({ title, data }) }),
  get: (id) => api(`/resumes/${id}`),
  update: (id, title, data) => api(`/resumes/${id}`, { method: "PUT", body: JSON.stringify({ title, data }) }),
  delete: (id) => api(`/resumes/${id}`, { method: "DELETE" })
};

export const aiApi = {
  improve: (text) => api("/ai/improve", { method: "POST", body: JSON.stringify({ text }) }),
  grammar: (text) => api("/ai/grammar", { method: "POST", body: JSON.stringify({ text }) }),
  ats: (data, job) => api("/ai/ats", { method: "POST", body: JSON.stringify({ data, job }) })
};
