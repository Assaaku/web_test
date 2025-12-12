import { ACCESS_TOKEN_KEY, API_BASE_URL } from "../config/api";

export const getStoredToken = () =>
  localStorage.getItem(ACCESS_TOKEN_KEY) || localStorage.getItem("access_token") || "";

export const clearStoredToken = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem("access_token");
};

export const saveToken = (accessToken, refreshToken) => {
  if (accessToken) {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem("access_token", accessToken);
  }
  if (refreshToken) {
    localStorage.setItem("team1_refresh_token", refreshToken);
    localStorage.setItem("refresh_token", refreshToken);
  }
};

export async function request(path, { method = "GET", body, headers = {}, token, skipAuth = false } = {}) {
  const finalHeaders = {
    "Content-Type": "application/json",
    ...headers,
  };

  const activeToken = token || (!skipAuth && getStoredToken());
  if (activeToken) {
    finalHeaders.Authorization = `Bearer ${activeToken}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: finalHeaders,
    body: body !== undefined ? (typeof body === "string" ? body : JSON.stringify(body)) : undefined,
  });

  if (response.status === 204) {
    return undefined;
  }

  const text = await response.text();
  let data = undefined;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error("[team1] Failed to parse response", err, text);
      throw new Error("Серверийн өгөгдлийг уншиж чадсангүй.");
    }
  }

  if (!response.ok) {
    const message = data?.message || data?.error || text || "Серверийн алдаа гарлаа.";
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return data;
}

/** Normalize ORDS list response to a plain array */
export const normalizeItems = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  if (Array.isArray(value.items)) return value.items;
  return [];
};

export const apiGet = (path, opts = {}) => request(path, { ...opts, method: "GET" });
export const apiPost = (path, body, opts = {}) => request(path, { ...opts, method: "POST", body });
export const apiPut = (path, body, opts = {}) => request(path, { ...opts, method: "PUT", body });
export const apiDelete = (path, opts = {}) => request(path, { ...opts, method: "DELETE" });
