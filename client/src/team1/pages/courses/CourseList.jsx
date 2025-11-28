import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCourses } from "./_useCourses";

export default function CourseList() {
  const { all, remove } = useCourses();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await all();
        setCourses(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Хичээлүүдийг серверээс уншиж чадсангүй.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleDelete = async (id, name) => {
    if (confirm(`“${name}” устгах уу?`)) {
      try {
        await remove(id);
        const data = await all();
        setCourses(Array.isArray(data) ? data : []);
      } catch (err) {
        alert("Устгах үеэр алдаа гарлаа. Дахин оролдож үзнэ үү.");
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
      <h2 className="text-xl font-semibold text-slate-800">📚 Хичээлүүдийн жагсаалт</h2>

      {loading && <p className="text-slate-500">Түр хүлээнэ үү...</p>}
      {error && <p className="text-rose-500">{error}</p>}

      {!loading && !error && courses.length === 0 ? (
        <p className="text-slate-500 italic">
          Хичээл олдсонгүй.{" "}
          <Link to="/team1/courses/create" className="text-blue-600 hover:underline">
            Шинэ хичээл үүсгэх
          </Link>
        </p>
      ) : null}

      {!loading && !error && courses.length > 0 && (
        <ul className="space-y-3">
          {courses.map((x) => (
            <li
              key={x.id}
              onClick={() => navigate(`/team1/courses/${x.id}`)}
              className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50 border rounded-xl p-4 hover:bg-blue-50 cursor-pointer transition"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-slate-800">
                  {x.name}{" "}
                  {x.cloned_course_id && <span className="text-xs text-slate-500 ml-1">🧬 Хуулбар</span>}
                </h3>
                <p className="text-sm text-slate-600">
                  {x.description?.slice(0, 80) || "Тайлбар оруулаагүй"}
                </p>
                <p className="text-xs text-slate-500">
                  🏫 Сургууль: {x.school_id || "-"} • 📅 {x.start_on || ""}
                </p>
              </div>
              <div onClick={(e) => e.stopPropagation()} className="flex gap-3">
                <Link to={`/team1/courses/${x.id}/edit`} className="text-amber-600 hover:underline text-sm">
                  Засах
                </Link>
                <button
                  onClick={() => handleDelete(x.id, x.name)}
                  className="text-rose-600 hover:underline text-sm"
                >
                  Устгах
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
