import { apiRequest } from "./api";

type LoginPayload = {
  username: string;
  password: string;
};

type UserProfile = {
  id: number;
  username: string;
};

export async function login(payload: LoginPayload) {
  return apiRequest<{ user: UserProfile }>("/auth/login", {
    method: "POST",
    data: payload,
  });
}

export async function getProfile() {
  return apiRequest<UserProfile>("/me", { method: "GET" });
}

export async function logout() {
  return apiRequest<{ message: string }>("/auth/logout", { method: "POST" });
}
