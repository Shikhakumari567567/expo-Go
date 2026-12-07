import api from "./api";
import * as SecureStore from "expo-secure-store";

export async function loginRequest(credentials) {
  const { data } = await api.post("/auth/login", credentials);
  await SecureStore.setItemAsync("webagency_token", data.token);
  return data.user;
}

export async function registerRequest(details) {
  const { data } = await api.post("/auth/register", details);
  await SecureStore.setItemAsync("webagency_token", data.token);
  return data.user;
}

export async function getCurrentUser() {
  const { data } = await api.get("/auth/me");
  return data.user;
}

export async function logoutRequest() {
  await SecureStore.deleteItemAsync("webagency_token");
}