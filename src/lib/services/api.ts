// API services for communicating with the backend

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Generic function to handle API responses
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: `HTTP error ${response.status}`,
    }));
    console.error("API Error:", response.status, error);
    throw new Error(error.message || "Ocorreu um erro na requisição");
  }
  return response.json();
};

// Authentication services
export const authService = {
  register: async (userData: {
    name: string;
    email: string;
    password: string;
  }) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  login: async (credentials: { email: string; password: string }) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });
    return handleResponse(response);
  },

  getCurrentUser: async (token: string) => {
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },
};

// Contact form services
export const contactService = {
  submitForm: async (formData: {
    name: string;
    company: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
  }) => {
    const response = await fetch(`${API_URL}/contacts/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    return handleResponse(response);
  },

  getAllContacts: async (token: string) => {
    const response = await fetch(`${API_URL}/contacts`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  getContactById: async (id: string, token: string) => {
    const response = await fetch(`${API_URL}/contacts/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  updateContactStatus: async (id: string, status: string, token: string) => {
    const response = await fetch(`${API_URL}/contacts/${id}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    return handleResponse(response);
  },
};

// Dashboard services
export const dashboardService = {
  getDashboardData: async (token: string) => {
    console.log(
      "Fetching dashboard data with token:",
      token ? "Present" : "Missing"
    );
    console.log("API URL:", `${API_URL}/dashboard/data`);
    try {
      const response = await fetch(`${API_URL}/dashboard/data`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return handleResponse(response);
    } catch (error) {
      console.error("Error in getDashboardData:", error);
      throw error;
    }
  },

  getMetrics: async (token: string) => {
    const response = await fetch(`${API_URL}/dashboard/metrics`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  getRecentActivities: async (token: string, limit = 5) => {
    const response = await fetch(
      `${API_URL}/dashboard/activities?limit=${limit}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return handleResponse(response);
  },

  getApiUsageBreakdown: async (token: string) => {
    const response = await fetch(`${API_URL}/dashboard/api-usage`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  updateMetrics: async (
    metricData: { type: string; value: number; previousValue: number },
    token: string
  ) => {
    const response = await fetch(`${API_URL}/dashboard/metrics`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(metricData),
    });
    return handleResponse(response);
  },
};

// Demo scheduling services
export const demoService = {
  scheduleDemo: async (demoData: {
    name: string;
    company: string;
    email: string;
    phone: string;
    preferredDate: string;
    preferredTime: string;
    interests: string[];
    message?: string;
  }) => {
    const response = await fetch(`${API_URL}/demo/schedule`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(demoData),
    });
    return handleResponse(response);
  },

  getDemoSchedules: async (token: string) => {
    const response = await fetch(`${API_URL}/demo/schedules`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  updateDemoStatus: async (id: string, status: string, token: string) => {
    const response = await fetch(`${API_URL}/demo/${id}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    return handleResponse(response);
  },
};
