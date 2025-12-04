import { request } from "./http";

export const fetchUsers = async (query = {}) => {
  const params = new URLSearchParams();
  if (query.role) params.set("role", query.role);
  if (query.school_id) params.set("school_id", query.school_id);
  const qs = params.toString();
  const suffix = qs ? `?${qs}` : "";
  const result = await request(`/users${suffix}`);
  return result?.items || [];
};
