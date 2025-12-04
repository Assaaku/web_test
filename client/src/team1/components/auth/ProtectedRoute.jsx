import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ProtectedRoute({ roles, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="p-6 text-slate-600">Нэвтрэлт шалгаж байна...</p>;
  }

  if (!user) {
    return <Navigate to="/team1/login" state={{ from: location }} replace />;
  }

  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    return (
      <div className="p-6 bg-white rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">Эрх хүрэхгүй</h2>
        <p className="text-slate-600">Таны эрх "{user.role}" энэ хуудсанд нэвтрэх боломжгүй.</p>
        <a href="/team1" className="text-blue-600 hover:underline text-sm">Буцах</a>
      </div>
    );
  }

  return children;
}
