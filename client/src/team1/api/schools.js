import { apiGet, apiPost, apiPut, normalizeItems } from "./http";

export const fetchSchools = async () => {
  const result = await apiGet(`/schools`);
  return normalizeItems(result);
};

export const fetchSchool = async (id) => apiGet(`/schools/${id}`);

export const createSchool = (payload) => apiPost(`/schools`, payload);

export const updateSchool = (id, payload) => apiPut(`/schools/${id}`, payload);
