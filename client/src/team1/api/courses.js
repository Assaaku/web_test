import { request } from "./http";
import { fetchSchools } from "./schools";

let cachedSchoolId = null;

const toIsoDate = (value) => {
  if (!value) return undefined;
  const date = typeof value === "string" && value.match(/^\d{4}-\d{2}-\d{2}$/)
    ? new Date(`${value}T00:00:00Z`)
    : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};

const buildCoursePayload = (data = {}) => {
  const payload = {
    name: data.name,
    description: data.description || null,
    start_on: toIsoDate(data.start_on || data.start_date),
    end_on: toIsoDate(data.end_on || data.end_date),
    picture: data.picture || undefined,
    category_id: data.category_id || data.category || undefined,
    cloned_course_id: data.cloned_course_id || data.clone_id || undefined,
    priority: data.priority ?? 1,
  };

  return Object.fromEntries(Object.entries(payload).filter(([, v]) => v !== undefined && v !== null));
};

const getDefaultSchoolId = async () => {
  if (cachedSchoolId) return cachedSchoolId;
  const schools = await fetchSchools();
  const firstId = schools?.[0]?.id || null;
  cachedSchoolId = firstId;
  return cachedSchoolId;
};

export const fetchCourses = async (schoolId) => {
  const targetSchool = schoolId ?? (await getDefaultSchoolId());
  if (!targetSchool) return [];
  const result = await request(`/schools/${targetSchool}/courses`);
  return result?.items || [];
};

export const fetchCourse = (courseId) => request(`/courses/${courseId}`);

export const createCourse = async (payload, schoolId) => {
  const targetSchool = schoolId ?? (await getDefaultSchoolId());
  if (!targetSchool) throw new Error("Сургууль олдсонгүй");
  return request(`/schools/${targetSchool}/courses`, { method: "POST", body: buildCoursePayload(payload) });
};

export const updateCourse = (courseId, payload) =>
  request(`/courses/${courseId}`, { method: "PUT", body: buildCoursePayload(payload) });

export const deleteCourse = (courseId) => request(`/courses/${courseId}`, { method: "DELETE" });
