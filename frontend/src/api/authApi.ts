import api from "./axios";

export const login = (data: {
  email: string;
  password: string;
  role: "admin" | "agent";
}) => api.post("/auth/login", data);

export const logout = () =>
  api.post("/auth/logout");

export const getCurrentUser = () =>
  api.get("/auth/me");