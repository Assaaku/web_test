import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchSchools } from "../api/schools";
import { fetchCourses } from "../api/courses";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ schools: 0, courses: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [schools, courses] = await Promise.all([fetchSchools(), fetchCourses()]);
        setStats({ schools: schools.length, courses: courses.length });
      } catch (err) {
        setError("Эхний өгөгдлийг серверээс уншиж чадсангүй.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Сайн уу, {user?.name || user?.email}</h1>
        <p className="text-slate-600">Таны эрх: <span className="font-semibold">{user?.role}</span></p>
        <p className="text-sm text-slate-500 mt-1">Энэ самбар нь нэвтэрсэн хэрэглэгчийн token болон эрх дээр тулгуурлан бодит API-гаас өгөгдөл татдаг.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-5 border border-slate-100">
          <p className="text-sm text-slate-500">Сургуулиуд</p>
          {loading ? <p className="text-slate-600">Ачааллаж байна...</p> : <p className="text-2xl font-bold">{stats.schools}</p>}
          {error && <p className="text-rose-600 text-sm mt-1">{error}</p>}
          <Link to="/team1/schools" className="text-blue-600 text-sm mt-2 inline-block">Жагсаалт руу</Link>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 border border-slate-100">
          <p className="text-sm text-slate-500">Хичээлүүд</p>
          {loading ? <p className="text-slate-600">Ачааллаж байна...</p> : <p className="text-2xl font-bold">{stats.courses}</p>}
          {error && <p className="text-rose-600 text-sm mt-1">{error}</p>}
          <Link to="/team1/courses" className="text-blue-600 text-sm mt-2 inline-block">Хичээлүүд рүү</Link>
        </div>
      </div>
    </div>
  );
}
