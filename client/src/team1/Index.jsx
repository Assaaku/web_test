import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

// --- Courses ---
import CourseList from "./pages/courses/CourseList";
import CourseCreate from "./pages/courses/CourseCreate";
import CourseDetail from "./pages/courses/CourseDetail";
import CourseEdit from "./pages/courses/CourseEdit";
import CourseReport from "./pages/courses/CourseReport";
import CategoryList from "./pages/categories/CategoryList";

// --- Lessons & Schools (Team1 nested routes) ---
import LessonsList from "./pages/LessonsList";
import CreateLesson from "./pages/CreateLesson";
import LessonDetails from "./pages/LessonDetails";
import EditLesson from "./pages/EditLesson";

import SchoolsList from "./pages/SchoolsList";
import SchoolCreate from "./pages/SchoolCreate";
import SchoolView from "./pages/SchoolView";
import SchoolReport from "./pages/SchoolReport";
import SchoolEdit from "./pages/SchoolEdit";

export default function Index() {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* --- Sidebar --- */}
      <Navbar />

      {/* --- Main content --- */}
      <main className="flex-1 ml-64 p-2">
        <Routes>
          {/* === COURSES === */}
          <Route index element={<Navigate to="courses" replace />} />
          <Route path="courses" element={<CourseList />} />
          <Route path="courses/create" element={<CourseCreate />} />
          <Route path="courses/:course_id" element={<CourseDetail />} />
          <Route path="courses/:course_id/edit" element={<CourseEdit />} />
          <Route path="courses/:course_id/report" element={<CourseReport />} />
          <Route path="categories" element={<CategoryList />} />

          {/* === LESSONS === */}
          <Route path="courses/:course_id/lessons" element={<LessonsList />} />
          <Route path="courses/:course_id/lessons/create" element={<CreateLesson />} />
          <Route path="courses/:course_id/lessons/:lesson_id" element={<LessonDetails />} />
          <Route path="courses/:course_id/lessons/:lesson_id/edit" element={<EditLesson />} />

          {/* === SCHOOLS === */}
          {/* cleaned after previous merge conflict to keep relative paths only */}
          <Route path="schools" element={<SchoolsList />} />
          <Route path="schools/create" element={<SchoolCreate />} />
          <Route path="schools/:school_id" element={<SchoolView />} />
          <Route path="schools/:school_id/report" element={<SchoolReport />} />
          <Route path="schools/:school_id/edit" element={<SchoolEdit />} />

          {/* === FALLBACK === */}
          <Route path="*" element={<Navigate to="courses" replace />} />
        </Routes>
      </main>
    </div>
  );
}
