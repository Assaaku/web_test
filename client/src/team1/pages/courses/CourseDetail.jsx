import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCourses } from "./_useCourses";

function Info({ label, value }) {
  return (
    <div>
      <p className="text-xs text-slate-500 uppercase tracking-wide">{label}</p>
      <p className="text-sm font-medium text-slate-800">{value || "-"}</p>
    </div>
  );
}

export default function CourseDetail() {
  const { course_id } = useParams();
  const { get } = useCourses();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCourse = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await get(course_id);
        setCourse(data);
      } catch (err) {
        setError("Энэ хичээлийг серверээс уншиж чадсангүй.");
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [course_id]);

  if (loading) {
    return <p className="p-6">Түр хүлээнэ үү...</p>;
  }

  if (error || !course) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-6 text-center max-w-2xl mx-auto mt-10">
        <p className="text-rose-500 text-lg font-medium mb-3">
          ❌ Энэ хичээл олдсонгүй.
        </p>
        <Link to="/team1/courses" className="text-blue-600 hover:underline text-sm">
          ← Хичээлүүдийн жагсаалт руу буцах
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-8 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="flex justify-between border-b pb-3">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">{course.name}</h1>
              <p className="text-sm text-slate-500 mt-1">ID: {course.id}</p>
              {course.clone_id && (
                <p className="text-xs text-slate-500">
                  🧬 Хуучин курсээс хуулбарласан: {course.clone_id}
                </p>
              )}
            </div>
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-full ${
                course.status === "Active"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              {course.status || "Inactive"}
            </span>
          </div>

          {course.picture && (
            <img
              src={course.picture.data || course.picture}
              alt="Хичээлийн зураг"
              className="rounded-lg shadow-sm w-full h-64 object-cover"
            />
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <Info label="🆔 Код" value={course.code} />
            <Info label="📚 Ангилал" value={course.category} />
            <Info label="👨‍🏫 Багш" value={course.teacher} />
            <Info label="🎓 Кредит" value={course.credit} />
            <Info label="🗓️ Семестр" value={course.semester} />
            <Info label="📖 Хэлбэр" value={course.format} />
            <Info label="📅 Эхлэх огноо" value={course.start_date} />
            <Info label="📅 Дуусах огноо" value={course.end_date} />
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 mb-2">📄 Тайлбар</h3>
            <p className="text-slate-700 leading-relaxed">
              {course.description || "Тайлбар оруулаагүй байна."}
            </p>
          </div>

          {course.syllabus && course.syllabus.data ? (
            <div className="mt-4">
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                📎 Силлабус файл
              </h3>
              <a
                href={course.syllabus.data}
                download={course.syllabus.name}
                className="text-blue-600 underline hover:text-blue-800"
              >
                {course.syllabus.name} татах
              </a>
            </div>
          ) : (
            <p className="text-slate-500 italic mt-4">
              📄 Силлабус файл оруулаагүй байна.
            </p>
          )}

          <div className="mt-8 border-t pt-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-3">
              📘 Хичээлийн агуулга
            </h3>
            <p className="text-slate-600 text-sm mb-3">
              Энэ хэсэгт тухайн хичээлийн лекц, лаборатори, семинарын материалууд багтана.
            </p>
            <Link
              to={`/team1/courses/${course.id}/lessons`}
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              ➡️ Хичээлийн агуулга руу орох
            </Link>
          </div>

          <div className="flex flex-wrap gap-3 pt-6 border-t mt-6">
            <Link
              to={`/team1/courses/${course.id}/edit`}
              className="px-4 py-2 rounded-lg border text-sm hover:bg-slate-50"
            >
              ✏️ Засах
            </Link>
            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 rounded-lg bg-slate-800 text-white text-sm hover:bg-slate-900"
            >
              ← Буцах
            </button>
          </div>
        </div>

        <aside className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3">
          <h3 className="text-sm font-semibold text-slate-700">🔑 Эрхийн мэдээлэл</h3>
          <p className="text-sm text-slate-600">Демо хэрэглэгчээр нэвтэрч token-оо ашиглан backend-ээс өгөгдөл авч байна.</p>
          <p className="text-xs text-slate-500">API: https://todu.mn/bs/lms/v1/courses/{course.id}</p>
        </aside>
      </div>
    </div>
  );
}
