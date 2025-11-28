import { BASE_URL } from "../../../utils/apiConfig";

// Cache the first available school so repeated calls don't keep hitting the API.
let cachedSchoolId = null;

const getToken = () => {
  const token = localStorage.getItem("access_token") || localStorage.getItem("token") || localStorage.getItem("lms_token");
  if (!token) {
    throw new Error("Нэвтэрнэ үү. Token олдсонгүй.");
  }
  return token;
};

const request = async (path, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  // Only attach Authorization when we have one; the backend requires it for our endpoints.
  try {
    const token = getToken();
    headers.Authorization = `Bearer ${token}`;
  } catch (e) {
    // Surface token issues to callers so UI can show the generic error message.
    throw e;
  }

  const response = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  if (response.status === 204) {
    return undefined;
  }

  const text = await response.text();
  if (!response.ok) {
    // Log the backend reply for debugging while throwing a clean error to the UI layer.
    console.error("[Team1] LMS request failed", response.status, response.statusText, text);
    throw new Error(text || "Алдаа гарлаа");
  }

  try {
    return text ? JSON.parse(text) : undefined;
  } catch (e) {
    console.error("[Team1] LMS JSON parse error", e, text);
    throw new Error("Серверийн өгөгдлийг ойлгож чадсангүй.");
  }
};

const toIsoDate = (value) => {
  if (!value) return undefined;
  // If user enters YYYY-MM-DD, convert to ISO start of day to satisfy DATE/TIMESTAMP pattern.
  const date = typeof value === "string" && value.match(/^\d{4}-\d{2}-\d{2}$/)
    ? new Date(`${value}T00:00:00Z`)
    : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};

const fetchSchools = async () => {
  const result = await request(`/schools`);
  return Array.isArray(result?.items) ? result.items : [];
};

const getDefaultSchoolId = async () => {
  if (cachedSchoolId) return cachedSchoolId;
  const schools = await fetchSchools();
  const firstId = schools?.[0]?.id || null;
  if (!firstId) return null;
  cachedSchoolId = firstId;
  return firstId;
};

const buildCoursePayload = (data = {}) => {
  const payload = {
    name: data.name,
    description: data.description || null,
    start_on: toIsoDate(data.start_on || data.start_date),
    end_on: toIsoDate(data.end_on || data.end_date),
    picture: data.picture || undefined,
    category_id: data.category_id || undefined,
    cloned_course_id: data.cloned_course_id || data.clone_id || undefined,
    priority: data.priority ?? 1,
  };

  // Remove undefined/null to keep payload clean for the LMS API.
  return Object.fromEntries(
    Object.entries(payload).filter(([, v]) => v !== undefined && v !== null)
  );
};

export function useCourses() {
  const all = async (schoolId) => {
    const targetSchool = schoolId ?? (await getDefaultSchoolId());
    if (!targetSchool) return [];
    const result = await request(`/schools/${targetSchool}/courses`);
    return result?.items || [];
  };

  const add = async (course, schoolId) => {
    const targetSchool = schoolId ?? (await getDefaultSchoolId());
    if (!targetSchool) {
      throw new Error("Сургуулийн мэдээлэл олдсонгүй");
    }
    const payload = buildCoursePayload(course);
    return request(`/schools/${targetSchool}/courses`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
  };

  const get = async (id) => request(`/courses/${id}`);

  const update = async (id, updated) => {
    const payload = buildCoursePayload(updated);
    return request(`/courses/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  };

  const remove = async (id) => request(`/courses/${id}`, { method: "DELETE" });

  const schools = async () => fetchSchools();

  return { all, add, get, update, remove, schools };
}
