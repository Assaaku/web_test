const KEY = "courses_v3";

export function useCourses() {
  const all = () => {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  };

  const add = (course) => {
    const list = all();
    localStorage.setItem(KEY, JSON.stringify([...list, course]));
  };

  const get = (id) => {
    const list = all();
    const course = list.find((c) => String(c.id) === String(id));
    return course ? { ...course } : null; // ✨ spread copy хийх нь зайлшгүй
  };

  const update = (id, updated) => {
    const list = all().map((c) =>
      String(c.id) === String(id) ? { ...c, ...updated } : c
    );
    localStorage.setItem(KEY, JSON.stringify(list));
  };

  const remove = (id) => {
    const list = all().filter((c) => String(c.id) !== String(id));
    localStorage.setItem(KEY, JSON.stringify(list));
  };

  return { all, add, get, update, remove };
}
