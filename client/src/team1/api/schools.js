import { request } from "./http";

export const fetchSchools = async () => {
  const result = await request(`/schools`);
  return Array.isArray(result?.items) ? result.items : [];
};

export const fetchSchool = async (id) => request(`/schools/${id}`);

export const createSchool = (payload) => request(`/schools`, { method: "POST", body: payload });

export const updateSchool = (id, payload) => request(`/schools/${id}`, { method: "PUT", body: payload });
