import { request, saveToken } from "./http";

export async function login(email, password) {
  const data = await request(`/token/email`, {
    method: "POST",
    body: { email, password },
    skipAuth: true,
  });
  if (data?.access_token) {
    saveToken(data.access_token, data.refresh_token);
  }
  return data;
}

export async function fetchCurrentUser(token) {
  return request(`/users/me`, { token });
}
