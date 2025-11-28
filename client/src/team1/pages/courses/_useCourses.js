import { fetchData } from "../../../utils/fetchData";

const BASE_URL = "https://todu.mn/bs/lms/v1";
let cachedSchoolId = null;

const getDefaultSchoolId = async () => {
  if (cachedSchoolId) return cachedSchoolId;
  const result = await fetchData(`${BASE_URL}/schools`, "GET", undefined, true);
  const firstId = result?.items?.[0]?.id;
  if (!firstId) {
    throw new Error("Сургуулийн мэдээлэл олдсонгүй");
  }
  cachedSchoolId = firstId;
  return firstId;
};

const buildCoursePayload = (data = {}) => {
  const payload = {
    name: data.name,
    description: data.description,
    start_on: data.start_on || data.start_date || undefined,
    end_on: data.end_on || data.end_date || undefined,
    picture: data.picture || undefined,
    category_id: data.category_id || undefined,
    cloned_course_id: data.cloned_course_id || data.clone_id || undefined,
    priority: data.priority || 1,
  };

  // remove undefined values so the API only receives filled fields
  return Object.fromEntries(Object.entries(payload).filter(([, v]) => v !== undefined && v !== null));
};

export function useCourses() {
  const all = async () => {
    const schoolId = await getDefaultSchoolId();
    const result = await fetchData(`${BASE_URL}/schools/${schoolId}/courses`, "GET", undefined, true);
    return result?.items || [];
  };

  const add = async (course) => {
    const schoolId = await getDefaultSchoolId();
    const payload = buildCoursePayload(course);
    return fetchData(`${BASE_URL}/schools/${schoolId}/courses`, "POST", payload, true);
  };

  const get = async (id) => fetchData(`${BASE_URL}/courses/${id}`, "GET", undefined, true);

  const update = async (id, updated) => {
    const payload = buildCoursePayload(updated);
    return fetchData(`${BASE_URL}/courses/${id}`, "PUT", payload, true);
  };

  const remove = async (id) => fetchData(`${BASE_URL}/courses/${id}`, "DELETE", undefined, true);

  return { all, add, get, update, remove };
}
