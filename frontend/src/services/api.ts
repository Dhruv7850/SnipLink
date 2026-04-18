import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || "http://localhost:3000";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

function shortUrlFromId(id: string): string {
  try {
    const { host } = new URL(API_BASE_URL);
    return `${host}/${id}`;
  } catch {
    return `localhost:3000/${id}`;
  }
}

export interface ShortenResponse {
  shortUrl: string;
}

export interface AnalyticsResponse {
  clicks: number;
}

export const shortenUrl = async (url: string): Promise<ShortenResponse> => {
  const { data } = await api.post<{ id: string }>("/url", { url });
  return { shortUrl: shortUrlFromId(data.id) };
};

export const getAnalytics = async (id: string): Promise<AnalyticsResponse> => {
  const { data } = await api.get<{ totalClicks: number }>(`/url/analytics/${id}`);
  return { clicks: data.totalClicks };
};

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AuthSuccessBody {
  message: string;
  token: string;
  user: AuthUser;
}

function normalizeUser(user: AuthUser): AuthUser {
  return { ...user, id: String(user.id) };
}

export const signup = async (name: string, email: string, password: string): Promise<AuthUser> => {
  const { data } = await api.post<AuthSuccessBody>("/user", { name, email, password });
  return normalizeUser(data.user);
};

export const login = async (email: string, password: string): Promise<AuthUser> => {
  const { data } = await api.post<AuthSuccessBody>("/user/login", { email, password });
  return normalizeUser(data.user);
};

export const logout = async (): Promise<void> => {
  await api.post("/user/logout");
};

export const getCurrentUser = async (): Promise<AuthUser> => {
  const { data } = await api.get<{ user: AuthUser }>("/user/me");
  return normalizeUser(data.user);
};
