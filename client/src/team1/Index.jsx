import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import LoginPage from "./pages/auth/Login";
import Dashboard from "./pages/Dashboard";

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
import UserList from "./pages/admin/UserList";

const Shell = () => {
  const { user } = useAuth();
  const location = useLocation();
  const mainPadding = user ? "flex-1 ml-64 p-4" : "flex-1 p-4";

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Navbar />
      <main className={mainPadding}>
        <Routes location={location}>
          <Route path="login" element={<LoginPage />} />

          <Route
            path="dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* === COURSES === */}
          <Route
            path="courses"
            element={
              <ProtectedRoute>
                <CourseList />
              </ProtectedRoute>
            }
          />
          <Route
            path="courses/create"
            element={
              <ProtectedRoute roles={["admin", "schooladmin", "schoolteacher"]}>
                <CourseCreate />
              </ProtectedRoute>
            }
          />
          <Route
            path="courses/:course_id"
            element={
              <ProtectedRoute>
                <CourseDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="courses/:course_id/edit"
            element={
              <ProtectedRoute roles={["admin", "schooladmin", "schoolteacher"]}>
                <CourseEdit />
              </ProtectedRoute>
            }
          />
          <Route
            path="courses/:course_id/report"
            element={
              <ProtectedRoute roles={["admin", "schooladmin", "schoolteacher"]}>
                <CourseReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="categories"
            element={
              <ProtectedRoute>
                <CategoryList />
              </ProtectedRoute>
            }
          />

          {/* === LESSONS === */}
          <Route
            path="courses/:course_id/lessons"
            element={
              <ProtectedRoute>
                <LessonsList />
              </ProtectedRoute>
            }
          />
          <Route
            path="courses/:course_id/lessons/create"
            element={
              <ProtectedRoute roles={["admin", "schooladmin", "schoolteacher"]}>
                <CreateLesson />
              </ProtectedRoute>
            }
          />
          <Route
            path="courses/:course_id/lessons/:lesson_id"
            element={
              <ProtectedRoute>
                <LessonDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="courses/:course_id/lessons/:lesson_id/edit"
            element={
              <ProtectedRoute roles={["admin", "schooladmin", "schoolteacher"]}>
                <EditLesson />
              </ProtectedRoute>
            }
          />

          {/* === SCHOOLS === */}
          <Route
            path="schools"
            element={
              <ProtectedRoute roles={["admin", "schooladmin"]}>
                <SchoolsList />
              </ProtectedRoute>
            }
          />
          <Route
            path="schools/create"
            element={
              <ProtectedRoute roles={["admin", "schooladmin"]}>
                <SchoolCreate />
              </ProtectedRoute>
            }
          />
          <Route
            path="schools/:school_id"
            element={
              <ProtectedRoute roles={["admin", "schooladmin"]}>
                <SchoolView />
              </ProtectedRoute>
            }
          />
          <Route
            path="schools/:school_id/report"
            element={
              <ProtectedRoute roles={["admin", "schooladmin"]}>
                <SchoolReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="report"
            element={
              <ProtectedRoute roles={["admin", "schooladmin"]}>
                <SchoolReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="schools/:school_id/edit"
            element={
              <ProtectedRoute roles={["admin", "schooladmin"]}>
                <SchoolEdit />
              </ProtectedRoute>
            }
          />

          {/* === ADMIN === */}
          <Route
            path="users"
            element={
              <ProtectedRoute roles={["admin"]}>
                <UserList />
              </ProtectedRoute>
            }
          />

          {/* === FALLBACK === */}
          <Route path="*" element={<Navigate to={user ? "dashboard" : "login"} replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default function Index() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  );
}
