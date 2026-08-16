import type {
  AuthTokens,
  ContextLog,
  DoctorReportSummary,
  Profile,
  RiskResult,
  SeizureLog,
} from "../types";
import { localToday } from "./date";


const API_BASE_URL =
  (import.meta as any).env?.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const ACCESS_TOKEN_KEY = "seizurelogs_access_token";
const REFRESH_TOKEN_KEY = "seizurelogs_refresh_token";

export const tokenStorage = {
  getAccess: () => localStorage.getItem(ACCESS_TOKEN_KEY),
  getRefresh: () => localStorage.getItem(REFRESH_TOKEN_KEY),
  set: (tokens: AuthTokens) => {
    localStorage.setItem(ACCESS_TOKEN_KEY, tokens.access);
    localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh);
  },
  setAccess: (access: string) => {
    localStorage.setItem(ACCESS_TOKEN_KEY, access);
  },
  clear: () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  },
};

class ApiError extends Error {
  status: number;
  data: unknown;
  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

async function tryRefreshToken(): Promise<boolean> {
  const refresh = tokenStorage.getRefresh();
  if (!refresh) return false;

  const res = await fetch(`${API_BASE_URL}/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!res.ok) return false;

  const data = await res.json();
  tokenStorage.setAccess(data.access);
  return true;
}


async function request<T>(
  path: string,
  options: RequestInit = {},
  { auth = true, retry = true }: { auth?: boolean; retry?: boolean } = {}
): Promise<T> {
  const headers = new Headers(options.headers);
  const isFormLike = options.body instanceof FormData;
  if (!isFormLike && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (auth) {
    const access = tokenStorage.getAccess();
    if (access) headers.set("Authorization", `Bearer ${access}`);
  }

  const res = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });

  if (res.status === 401 && auth && retry) {
    const refreshed = await tryRefreshToken();
    if (refreshed) {
      return request<T>(path, options, { auth, retry: false });
    }
    tokenStorage.clear();
    throw new ApiError("Session expired", 401, null);
  }

  if (!res.ok) {
    let data: unknown = null;
    try {
      data = await res.json();
    } catch {
      /* no JSON body */
    }
    const message =
      (data as any)?.error ||
      (data as any)?.detail ||
      `Request failed (${res.status})`;
    throw new ApiError(message, res.status, data);
  }

  if (res.status === 204) return undefined as T;

  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("text/csv")) {
    return (await res.text()) as unknown as T;
  }
  return res.json();
}



export function registerUser(payload: {
  username: string;
  email?: string;
  password: string;
}) {
  return request<{ username: string; email: string }>(
    "/register/",
    { method: "POST", body: JSON.stringify(payload) },
    { auth: false }
  );
}

export async function loginUser(payload: {
  username: string;
  password: string;
}) {
  const tokens = await request<AuthTokens>(
    "/token/",
    { method: "POST", body: JSON.stringify(payload) },
    { auth: false }
  );
  tokenStorage.set(tokens);
  return tokens;
}

export function logoutUser() {
  tokenStorage.clear();
}



export function getProfile() {
  return request<Profile>("/profile/");
}

export function updateProfile(payload: Partial<Profile>) {
  return request<Profile>("/profile/", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}


export async function deleteAccount(password: string) {
  await request<void>("/account/delete/", {
    method: "DELETE",
    body: JSON.stringify({ password }),
  });
  tokenStorage.clear();
}



export function listSeizureLogs() {
  return request<SeizureLog[]>("/logs/seizure/");
}

export function getSeizureLog(id: number) {
  return request<SeizureLog>(`/logs/seizure/${id}/`);
}

export function createSeizureLog(
  payload: Pick<SeizureLog, "timestamp" | "duration" | "seizure_type" | "notes">
) {
  return request<SeizureLog>("/logs/seizure/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateSeizureLog(id: number, payload: Partial<SeizureLog>) {
  return request<SeizureLog>(`/logs/seizure/${id}/`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteSeizureLog(id: number) {
  return request<void>(`/logs/seizure/${id}/`, { method: "DELETE" });
}


export function listContextLogs() {
  return request<ContextLog[]>("/logs/context/");
}

export function getContextLog(id: number) {
  return request<ContextLog>(`/logs/context/${id}/`);
}

export function createContextLog(
  payload: Pick<
    ContextLog,
    "date" | "sleep_hours" | "stress_level" | "missed_medication"
  >
) {
  return request<ContextLog>("/logs/context/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateContextLog(id: number, payload: Partial<ContextLog>) {
  return request<ContextLog>(`/logs/context/${id}/`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteContextLog(id: number) {
  return request<void>(`/logs/context/${id}/`, { method: "DELETE" });
}


export function getRisk() {
  return request<RiskResult>(`/risk/?date=${localToday()}`);
}


export function getReportSummary(start: string, end: string) {
  return request<DoctorReportSummary>(
    `/logs/report/summary/?start=${start}&end=${end}`
  );
}


export async function downloadDoctorReport(start: string, end: string) {
  const access = tokenStorage.getAccess();
  const res = await fetch(
    `${API_BASE_URL}/logs/report/?start=${start}&end=${end}`,
    { headers: access ? { Authorization: `Bearer ${access}` } : {} }
  );
  if (!res.ok) {
    throw new ApiError("Could not generate report", res.status, null);
  }
  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `seizure_report_${start}_${end}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
}

export { ApiError };