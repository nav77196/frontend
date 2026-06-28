import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }


    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async(error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      originalRequest.url !== "/auth/refresh"   
    ) {
      originalRequest._retry = true;
      try{

          const response = await api.post("/auth/refresh");
     localStorage.setItem(
  "accessToken",
  response.data.accessToken
);

originalRequest.headers.Authorization =
    `Bearer ${response.data.accessToken}`;

    return api(originalRequest);

      }catch (err) {
         localStorage.removeItem("accessToken");
         return Promise.reject(err);

      }

   
    }

    return Promise.reject(error);
  }
);

export default api;