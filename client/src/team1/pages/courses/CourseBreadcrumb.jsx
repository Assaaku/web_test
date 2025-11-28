import { Link, useLocation, useParams } from "react-router-dom";
import { useCourses } from "./_useCourses";

export default function CourseBreadcrumb() {
  const { course_id } = useParams();
  const { get } = useCourses();
  const location = useLocation();
  const course = get(course_id);

  // Route-ийн дагуу breadcrumb label сонгоно
  const path = location.pathname;
  let current = "";
  if (path.includes("/edit")) current = "Хичээл засварлах";
  else if (path.includes("/report")) current = "Тайлан";
  else if (path.includes("/lessons")) current = "Хичээлийн агуулга";
  else current = "Хичээлийн дэлгэрэнгүй";

  return (
    <nav className="text-sm text-slate-600 mb-4">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link to="/team1/courses" className="text-blue-600 hover:underline">
            🏫 Бакалаврын сургалт
          </Link>
        </li>
        <span>/</span>
        <li>Мэдээллийн технологийн салбар</li>
        <span>/</span>
        <li>2025–2026 оны хичээлийн жил</li>
        <span>/</span>
        <li>Намрын улирал</li>
        {course && (
          <>
            <span>/</span>
            <li>
              <Link
                to={`/team1/courses/${course.id}`}
                className="text-blue-600 hover:underline"
              >
                {course.code} ({course.teacher})
              </Link>
            </li>
          </>
        )}
        <span>/</span>
        <li className="font-medium text-slate-800">{current}</li>
      </ol>
    </nav>
  );
}
