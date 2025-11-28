import { Link, useNavigate, useParams } from "react-router-dom";
import { useCourses } from "./_useCourses";



export default function CourseDetail() {
  const { course_id } = useParams();
  const { get } = useCourses();
  const navigate = useNavigate();
  const course = get(course_id);

  if (!course) {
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
           {/* <CourseBreadcrumb /> */}
        {/* --- Зүүн хэсэг: Үндсэн мэдээлэл --- */}
        <div className="md:col-span-2 space-y-6">
          {/* Гарчиг хэсэг */}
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

          {/* Зураг байвал */}
          {course.picture && (
            <img
              src={course.picture.data || course.picture}
              alt="Хичээлийн зураг"
              className="rounded-lg shadow-sm w-full h-64 object-cover"
            />
          )}

          {/* Үндсэн мэдээлэл */}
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

          {/* Тайлбар */}
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">📄 Тайлбар</h3>
            <p className="text-slate-700 leading-relaxed">
              {course.description || "Тайлбар оруулаагүй байна."}
            </p>
          </div>

          {/* Силлабус файл */}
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

          {/* Хичээлийн агуулга руу линк */}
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

          {/* Action товчлуурууд */}
          <div className="flex flex-wrap gap-3 pt-6 border-t mt-6">
            <Link
              to={`/team1/courses/${course.id}/edit`}
              className="bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-600"
            >
              ✏️ Засах
            </Link>
            <Link
              to={`/team1/courses/${course.id}/report`}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
              📈 Тайлан
            </Link>
            <button
              onClick={() => navigate("/team1/courses")}
              className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-300"
            >
              ← Буцах
            </button>
          </div>
        </div>

        {/* --- Баруун талын нэмэлт мэдээлэл --- */}
        <aside className="bg-slate-50 border rounded-xl p-5 space-y-3">
          <h3 className="font-semibold text-slate-700 border-b pb-2">
            🔍 Нэмэлт мэдээлэл
          </h3>
          <p className="text-sm text-slate-600">
            🕒 Үүссэн огноо:{" "}
            <span className="font-medium text-slate-800">
              {new Date(Number(course.id)).toLocaleDateString()}
            </span>
          </p>
          <p className="text-sm text-slate-600">
            🧬 Clone ID:{" "}
            <span className="font-medium text-slate-800">
              {course.clone_id || "—"}
            </span>
          </p>
          <p className="text-sm text-slate-600">
            🏫 Тэнхим: {course.department || "Мэдээллийн технологи"}
          </p>
          <p className="text-sm text-slate-600">
            📈 Статус: {course.status || "Inactive"}
          </p>
        </aside>
      </div>
    </div>
  );
}

/* --- Дэд компонент --- */
function Info({ label, value }) {
  return (
    <div className="p-3 rounded-xl border bg-slate-50">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-base font-medium text-slate-800">{value || "—"}</p>
    </div>
  );
}
