import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1",
  withCredentials: true,
});

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 and haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Attempt to refresh the token
        await axios.post(
          `${import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1"}/auth/refresh-token`,
          {},
          { withCredentials: true }
        );

        // Retry the original request with new token
        return api(originalRequest);
      } catch (refreshError) {
        // ✅ Clear tokens silently - let AuthContext handle the redirect
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        
        // ✅ Reject without page reload
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;