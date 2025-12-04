import { fetchCourse, fetchCourses, createCourse, updateCourse, deleteCourse } from "../../api/courses";
import { fetchSchools } from "../../api/schools";

export function useCourses() {
  const all = async (schoolId) => fetchCourses(schoolId);

  const add = async (course, schoolId) => createCourse(course, schoolId);

  const get = async (id) => fetchCourse(id);

  const update = async (id, updated) => updateCourse(id, updated);

  const remove = async (id) => deleteCourse(id);

  const schools = async () => fetchSchools();

  return { all, add, get, update, remove, schools };
}
