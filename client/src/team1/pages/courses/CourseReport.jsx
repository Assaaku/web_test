import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchCourse } from "../../api/courses";
import CourseReportSection from "../../components/reports/CourseReportSection";

export default function CourseReport() {
  const params = useParams();
  const courseId = params.course_id || params.courseId;
  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!courseId) {
      setError("Курсийн ID олдсонгүй.");
      setLoading(false);
      return;
    }
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchCourse(courseId);
        setCourse(data);
      } catch (err) {
        setError(err?.message || "Курсийн мэдээлэл уншиж чадсангүй.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [courseId]);

  if (loading) return <p className="p-6">Түр хүлээнэ үү...</p>;
  if (error || !course)
    return (
      <div className="p-6 text-center">
        <p className="text-rose-500 mb-3">{error || "Курс олдсонгүй."}</p>
        <Link to={`/team1/courses/${courseId}`} className="text-blue-600 hover:underline text-sm">
          ← Буцах
        </Link>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500">Курс ID: {course.id}</p>
          <h1 className="text-2xl font-bold text-slate-900">{course.name}</h1>
        </div>
        <Link to={`/team1/courses/${course.id}`} className="px-3 py-2 rounded-lg border text-sm hover:bg-slate-50">
          ← Курс руу буцах
        </Link>
      </div>

      <CourseReportSection courseId={course.id} />
    </div>
  );
}
