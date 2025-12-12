import { useEffect, useMemo, useState } from "react";
import {
  fetchCourseAttendances,
  fetchCourseExams,
  fetchCourseGradebook,
  fetchCourseLessons,
  fetchCourseSubmissions,
  fetchCourseUsers,
} from "../../api/courses";
import { computeCourseReport } from "./reportMath";

export default function CourseReportSection({ courseId, lessons, gradebook, gradebookAttendances, gradebookExams, gradebookSubmissions, users }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [state, setState] = useState({ lessons, gradebook, attendances: gradebookAttendances, exams: gradebookExams, submissions: gradebookSubmissions, users });

  useEffect(() => {
    const missing = [lessons, gradebook, gradebookAttendances, gradebookExams, gradebookSubmissions, users].some((x) => !x);
    if (!courseId || !missing) return;

    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const [g, a, e, s, l, u] = await Promise.all([
          gradebook || fetchCourseGradebook(courseId),
          gradebookAttendances || fetchCourseAttendances(courseId),
          gradebookExams || fetchCourseExams(courseId),
          gradebookSubmissions || fetchCourseSubmissions(courseId),
          lessons || fetchCourseLessons(courseId),
          users || fetchCourseUsers(courseId),
        ]);
        setState({ gradebook: g?.items || g || [], attendances: a?.items || a || [], exams: e?.items || e || [], submissions: s?.items || s || [], lessons: l?.items || l || [], users: u?.items || u || [] });
      } catch (err) {
        setError(err?.message || "Тайлангийн өгөгдөл уншиж чадсангүй.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [courseId, lessons, gradebook, gradebookAttendances, gradebookExams, gradebookSubmissions, users]);

  const computed = useMemo(
    () => computeCourseReport({
      gradebook: state.gradebook || gradebook || [],
      attendances: state.attendances || gradebookAttendances || [],
      exams: state.exams || gradebookExams || [],
      submissions: state.submissions || gradebookSubmissions || [],
      lessons: state.lessons || lessons || [],
      users: state.users || users || [],
    }),
    [state, lessons, gradebook, gradebookAttendances, gradebookExams, gradebookSubmissions, users]
  );

  if (loading && !state.gradebook) return <p className="text-slate-500">Тайлангийн өгөгдөл ачаалж байна...</p>;
  if (error) return <p className="text-rose-500">{error}</p>;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Нийт сурагч" value={computed.totalStudents} />
        <StatCard label="Дундаж дүн" value={computed.avgGradePoint.toFixed(2)} />
        <StatCard label="Дундаж ирц" value={`${computed.attendanceAvg.toFixed(1)} оноо`} />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border p-4">
        <h3 className="font-semibold mb-3">Оюутнууд</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <StudentList title="Шилдэг 5" items={computed.top5} />
          <StudentList title="Анхаарах 5" items={computed.bottom5} />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <StatCard label="Шалгалтын дундаж" value={computed.examAvg.toFixed(1)} />
        <StatCard label="Ирцийн дундаж" value={computed.attendanceAvg.toFixed(1)} />
        <StatCard label="Даалгаврын дундаж" value={computed.submissionAvg.toFixed(1)} />
      </div>

      {computed.weakLessons?.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border p-4">
          <h3 className="font-semibold mb-3">Анхаарах хичээлүүд</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="text-left text-slate-500">
                <tr>
                  <th className="py-2 pr-4">Хичээл</th>
                  <th className="py-2 pr-4">Илгээсэн</th>
                  <th className="py-2 pr-4">Даалгавар</th>
                  <th className="py-2 pr-4">Ирц</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {computed.weakLessons.map((row) => (
                  <tr key={row.lesson.id}>
                    <td className="py-2 pr-4">{row.lesson.title || row.lesson.name || row.lesson.id}</td>
                    <td className="py-2 pr-4">{row.submissions}</td>
                    <td className="py-2 pr-4">{row.submissionAvg.toFixed(1)}</td>
                    <td className="py-2 pr-4">{row.attendanceAvg.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

const StatCard = ({ label, value }) => (
  <div className="bg-white rounded-2xl shadow-sm border p-4">
    <p className="text-sm text-slate-500">{label}</p>
    <p className="text-2xl font-semibold text-slate-900">{value}</p>
  </div>
);

const StudentList = ({ title, items }) => (
  <div>
    <h4 className="text-sm font-semibold text-slate-700 mb-2">{title}</h4>
    <ul className="space-y-2">
      {items?.map((s) => (
        <li key={s.id || s.user_id} className="flex items-center justify-between text-sm bg-slate-50 px-3 py-2 rounded-lg">
          <span>{s.name || s.full_name || s.user_name || s.user_id}</span>
          <span className="font-semibold">{Number(s.grade_point || s.grade || 0).toFixed(2)}</span>
        </li>
      )) || <li className="text-slate-500 text-sm">Мэдээлэл алга</li>}
    </ul>
  </div>
);
