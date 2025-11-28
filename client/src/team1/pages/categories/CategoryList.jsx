import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useCourses } from "../courses/_useCourses";

export default function CategoryList() {
  const navigate = useNavigate();
  const { all, remove } = useCourses();
  const [searchParams, setSearchParams] = useSearchParams();

  const [q, setQ] = useState("");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const activeCategory = searchParams.get("category");

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await all();
        setCourses(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Ангиллыг уншиж чадсангүй. Сүлжээ эсвэл эрхээ шалгана уу.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const byCategory = useMemo(() => {
    const map = new Map();
    for (const c of courses) {
      const key = c.category?.trim() || c.category_id || "(Uncategorized)";
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(c);
    }
    if (activeCategory && map.has(activeCategory)) {
      return new Map([[activeCategory, map.get(activeCategory)]]);
    }
    return map;
  }, [courses, activeCategory]);

  const filteredByCategory = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return byCategory;
    const map = new Map();
    for (const [cat, list] of byCategory.entries()) {
      const keep = list.filter((c) =>
        [c.name, c.code, c.teacher, c.semester, c.category, c.category_id]
          .filter(Boolean)
          .some((s) => String(s).toLowerCase().includes(query))
      );
      if (keep.length) map.set(cat, keep);
    }
    return map;
  }, [byCategory, q]);

  const clearCategory = () => {
    searchParams.delete("category");
    setSearchParams(searchParams, { replace: true });
  };

  const handleDelete = async (id, name) => {
    if (confirm(`“${name}” устгах уу?`)) {
      try {
        await remove(id);
        const data = await all();
        setCourses(Array.isArray(data) ? data : []);
      } catch (err) {
        alert("Устгах боломжгүй байна. Эрх эсвэл серверийн алдааг шалгана уу.");
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Ангиллууд</h1>
        <div className="flex gap-2">
          <Link
            to="/team1/courses"
            className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm"
          >
            📚 Бүх хичээл
          </Link>
          <Link
            to="/team1/courses/create"
            className="px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-sm"
          >
            ➕ Шинэ хичээл
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Нэр, код, багшаар хайх"
            className="border rounded-lg px-3 py-2 flex-1"
          />
          {activeCategory && (
            <button onClick={clearCategory} className="text-sm text-amber-600">
              🔄 Бүх ангиллыг харах
            </button>
          )}
        </div>
      </div>

      {loading && <p className="text-slate-500">Түр хүлээнэ үү...</p>}
      {error && <p className="text-rose-500">{error}</p>}

      {!loading && !error && (
        <div className="space-y-4">
          {Array.from(filteredByCategory.entries()).map(([cat, list]) => (
            <section key={cat} className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{cat}</h2>
                  <p className="text-sm text-slate-500">{list.length} хичээл</p>
                </div>
                {cat !== "(Uncategorized)" && (
                  <button
                    onClick={() => navigate(`/team1/courses?category=${encodeURIComponent(cat)}`)}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Хичээлүүд рүү очих →
                  </button>
                )}
              </div>

              <ul className="divide-y divide-slate-100">
                {list.map((c) => (
                  <li key={c.id} className="py-3 flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="font-semibold text-slate-800">{c.name}</p>
                      <p className="text-sm text-slate-600">{c.code} — {c.teacher}</p>
                      <p className="text-xs text-slate-500">{c.semester} • {c.format}</p>
                    </div>
                    <div className="flex gap-3 text-sm">
                      <Link to={`/team1/courses/${c.id}/edit`} className="text-amber-600 hover:underline">
                        Засах
                      </Link>
                      <button
                        onClick={() => handleDelete(c.id, c.name)}
                        className="text-rose-600 hover:underline"
                      >
                        Устгах
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
