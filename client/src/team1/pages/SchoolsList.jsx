import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchSchools } from "../api/schools";
import { useAuth } from "../context/AuthContext";

export default function SchoolsList() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchSchools();
        setSchools(data);
      } catch (err) {
        setError("Сургууль ачааллахад алдаа гарлаа. Токен болон эрхээ шалгана уу.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-sm p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Сургуулиуд</h1>
          <p className="text-sm text-slate-500">Backend API-гаас татсан сургуулиудын жагсаалт.</p>
        </div>
        {user && ["admin", "schooladmin"].includes(user.role) && (
          <button
            onClick={() => navigate("/team1/schools/create")}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm"
          >
            ➕ Шинэ сургууль
          </button>
        )}
      </div>

      {loading && <p className="text-slate-600">Түр хүлээнэ үү...</p>}
      {error && <p className="text-rose-600">{error}</p>}

      {!loading && !error && schools.length === 0 && (
        <p className="text-slate-500">Сургууль олдсонгүй.</p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {schools.map((school) => (
          <article
            key={school.id}
            onClick={() => navigate(`/team1/schools/${school.id}`)}
            className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 cursor-pointer hover:shadow-md transition"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-800">{school.name}</h3>
                <p className="text-xs text-slate-500">ID: {school.id}</p>
              </div>
              <span className="text-[10px] px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">API</span>
            </div>
            <p className="text-sm text-slate-600 mt-2 line-clamp-2">{school.description || "Тайлбар оруулаагүй."}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
