import { useEffect, useMemo, useState } from "react";
import { fetchCourseGradebook, fetchCourseUsers, fetchCourses } from "../api/courses";
import { fetchSchools } from "../api/schools";
import { computeCourseReport } from "../components/reports/reportMath";

export default function SchoolReport() {
  const [schools, setSchools] = useState([]);
  const [activeSchool, setActiveSchool] = useState("");
  const [courses, setCourses] = useState([]);
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSchools()
      .then(setSchools)
      .catch((err) => setError(err?.message || "Сургуулиудыг уншиж чадсангүй."));
  }, []);

  useEffect(() => {
    if (!activeSchool) return;
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const courseList = await fetchCourses(activeSchool);
        setCourses(courseList);
        const reports = await Promise.all(
          courseList.map(async (c) => {
            const [g, users] = await Promise.all([
              fetchCourseGradebook(c.id).catch(() => ({ items: [] })),
              fetchCourseUsers(c.id).catch(() => []),
            ]);
            return { course: c, summary: computeCourseReport({ gradebook: g.items || g || [], users }) };
          })
        );
        setSummaries(reports);
      } catch (err) {
        setError(err?.message || "Тайлангийн өгөгдөл татахад алдаа гарлаа.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [activeSchool]);

  const totals = useMemo(() => {
    if (!summaries.length) return { students: 0, avgGrade: 0 };
    const students = summaries.reduce((sum, s) => sum + (s.summary.totalStudents || 0), 0);
    const avgGrade = summaries.reduce((sum, s) => sum + (s.summary.avgGradePoint || 0), 0) / summaries.length;
    return { students, avgGrade };
  }, [summaries]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500">Тайлан</p>
          <h1 className="text-2xl font-bold text-slate-900">Сургуулийн статистик</h1>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border p-4 space-y-3">
        <label className="text-sm font-medium text-slate-700">Сургуулиа сонгох</label>
        <select
          className="border rounded-lg px-3 py-2"
          value={activeSchool}
          onChange={(e) => setActiveSchool(e.target.value)}
        >
          <option value="">-- Сонгох --</option>
          {schools.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        {error && <p className="text-rose-500 text-sm">{error}</p>}
      </div>

      {loading && <p className="text-slate-500">Тайлан ачаалж байна...</p>}

      {!loading && activeSchool && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl shadow-sm border p-4">
              <p className="text-sm text-slate-500">Нийт оюутан</p>
              <p className="text-2xl font-semibold text-slate-900">{totals.students}</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border p-4">
              <p className="text-sm text-slate-500">Дундаж голч</p>
              <p className="text-2xl font-semibold text-slate-900">{totals.avgGrade.toFixed(2)}</p>
            </div>
          </div>

          <div className="grid gap-4">
            {summaries.map((row) => (
              <div key={row.course.id} className="bg-white rounded-2xl shadow-sm border p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500">Курс ID: {row.course.id}</p>
                  <p className="font-semibold text-slate-900">{row.course.name}</p>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-700">
                  <span>Оюутан: {row.summary.totalStudents}</span>
                  <span>Дундаж: {row.summary.avgGradePoint.toFixed(2)}</span>
                </div>
              </div>
            ))}

            {!summaries.length && <p className="text-slate-500 text-sm">Курс олдсонгүй.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
