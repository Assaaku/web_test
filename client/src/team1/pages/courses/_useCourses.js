import { fetchData } from "../../../utils/fetchData";

const BASE_URL = "https://todu.mn/bs/lms/v1";

export function useCourses() {
  const all = async () =>
    fetchData(`${BASE_URL}/courses`, "GET", undefined, true) || [];

  const add = async (course) =>
    fetchData(`${BASE_URL}/courses`, "POST", course, true);

  const get = async (id) =>
    fetchData(`${BASE_URL}/courses/${id}`, "GET", undefined, true);

  const update = async (id, updated) =>
    fetchData(`${BASE_URL}/courses/${id}`, "PUT", updated, true);

  const remove = async (id) =>
    fetchData(`${BASE_URL}/courses/${id}`, "DELETE", undefined, true);

  return { all, add, get, update, remove };
}
