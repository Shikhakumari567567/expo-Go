import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { API_URL } from "../constants/config";

const api = axios.create({ baseURL: API_URL, timeout: 15000 });

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("webagency_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;