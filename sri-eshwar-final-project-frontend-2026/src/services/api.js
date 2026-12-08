import axios from "axios";

const USER_STORAGE_KEY = "pulseworks_user";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:20000/api/v1",
  withCredentials: true,
});

export function getStoredUser() {
  try {
    const user = localStorage.getItem(USER_STORAGE_KEY);
    return user ? JSON.parse(user) : null;
  } catch {
    localStorage.removeItem(USER_STORAGE_KEY);
    return null;
  }
}

export function storeUser(user) {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

export function clearStoredUser() {
  localStorage.removeItem(USER_STORAGE_KEY);
}

export function getApiError(error) {
  return error.response?.data?.message || error.message || "Request failed";
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearStoredUser();
      if (window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    }
    return Promise.reject(error);
  },
);

export default api;
