import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://employee-details-2.onrender.com/api',   
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        console.error("Unauthorized - redirect to login if you have auth");
      } else if (error.response.status === 500) {
        console.error("Server error");
      }
      return Promise.reject(error.response.data?.error || error.response.data || error.message);
    }
    return Promise.reject(error.message || "Network error");
  }
);

export default axiosInstance;