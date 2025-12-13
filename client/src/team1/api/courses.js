import { apiDelete, apiGet, apiPost, apiPut, normalizeItems, request } from "./http";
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
  const result = await apiGet(`/schools/${targetSchool}/courses`);
  return normalizeItems(result);
};

export const fetchCourse = (courseId) => apiGet(`/courses/${courseId}`);

export const createCourse = async (payload, schoolId) => {
  const targetSchool = schoolId ?? (await getDefaultSchoolId());
  if (!targetSchool) throw new Error("Сургууль олдсонгүй");
  return apiPost(`/schools/${targetSchool}/courses`, buildCoursePayload(payload));
};

export const updateCourse = (courseId, payload) => apiPut(`/courses/${courseId}`, buildCoursePayload(payload));

export const deleteCourse = (courseId) => apiDelete(`/courses/${courseId}`);

// Gradebook/reporting helpers
export const fetchCourseGradebook = (courseId) => apiGet(`/courses/${courseId}/gradebook`);
export const fetchCourseAttendances = (courseId) => apiGet(`/courses/${courseId}/gradebook/attendances`);
export const fetchCourseExams = (courseId) => apiGet(`/courses/${courseId}/gradebook/exams`);
export const fetchCourseSubmissions = (courseId) => apiGet(`/courses/${courseId}/gradebook/submissions`);
export const fetchCourseLessons = (courseId) => apiGet(`/courses/${courseId}/lessons`).then(normalizeItems);
export const fetchCourseUsers = (courseId) => apiGet(`/courses/${courseId}/users`).then(normalizeItems);
