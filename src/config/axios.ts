import axios from "axios";

const config = {
  baseURL: import.meta.env.VITE_API_BASE_URL,
};

export const publicApi = axios.create(config);

const api = axios.create(config);

api.interceptors.request.use((requestConfig) => {
  const token = localStorage.getItem("token");
  if (token) {
    requestConfig.headers.set("token", token);
  }
  return requestConfig;
});
export default api;
