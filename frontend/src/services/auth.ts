import api from "./api";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role: "admin" | "manager" | "student";
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: "admin" | "manager" | "student";
}

export const authService = {
  login: (payload: LoginPayload) =>
    api.post<{ tokens: AuthTokens; user: User }>("/auth/login", payload),

  register: (payload: RegisterPayload) =>
    api.post<{ tokens: AuthTokens; user: User }>("/auth/register", payload),

  logout: () => api.post("/auth/logout"),

  getProfile: () => api.get<User>("/auth/profile"),
};
