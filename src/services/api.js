// API Configuration
const API_BASE_URL = 'http://localhost:5000/api'

// Helper function to make API calls
const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'API request failed')
    }

    return data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

// Contact API
export const contactAPI = {
  sendMessage: (formData) =>
    apiCall('/contact/send', {
      method: 'POST',
      body: JSON.stringify(formData),
    }),

  getAllMessages: () =>
    apiCall('/contact/admin/all', {
      method: 'GET',
    }),

  getMessage: (id) =>
    apiCall(`/contact/admin/${id}`, {
      method: 'GET',
    }),

  deleteMessage: (id) =>
    apiCall(`/contact/admin/${id}`, {
      method: 'DELETE',
    }),

  getStats: () =>
    apiCall('/contact/admin/stats/overview', {
      method: 'GET',
    }),
}

// Projects API
export const projectsAPI = {
  getAllProjects: (featured = false) =>
    apiCall(`/projects${featured ? '?featured=true' : ''}`, {
      method: 'GET',
    }),

  getProject: (id) =>
    apiCall(`/projects/${id}`, {
      method: 'GET',
    }),

  createProject: (projectData) =>
    apiCall('/projects/admin/create', {
      method: 'POST',
      body: JSON.stringify(projectData),
    }),

  updateProject: (id, projectData) =>
    apiCall(`/projects/admin/${id}`, {
      method: 'PUT',
      body: JSON.stringify(projectData),
    }),

  deleteProject: (id) =>
    apiCall(`/projects/admin/${id}`, {
      method: 'DELETE',
    }),
}

// Health Check
export const healthCheck = () =>
  apiCall('/health', {
    method: 'GET',
  })

export default {
  contactAPI,
  projectsAPI,
  healthCheck,
}
