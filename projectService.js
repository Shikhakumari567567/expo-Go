import api from "./api";

export async function fetchMyProjects() {
  const { data } = await api.get("/projects/my");
  return data.projects;
}

export async function createProjectRequest(payload) {
  const { data } = await api.post("/projects", payload);
  return data.project;
}

export async function fetchServices() {
  const { data } = await api.get("/services");
  return data.services;
}
