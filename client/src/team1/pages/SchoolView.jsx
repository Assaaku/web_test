import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchSchool } from "../api/schools";
import { API_BASE_URL } from "../config/api";

export default function SchoolView() {
  const { school_id } = useParams();
  const navigate = useNavigate();
  const [school, setSchool] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchSchool(school_id);
        setSchool(data);
      } catch (err) {
        setError("Сургуулийн мэдээллийг ачааллах боломжгүй байна.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [school_id]);

  if (loading) {
    return <p className="p-6">Ачааллаж байна...</p>;
  }

  if (error || !school) {
    return (
      <div className="p-6 bg-white rounded-xl shadow-sm">
        <p className="text-rose-600">{error || "Сургууль олдсонгүй"}</p>
        <button onClick={() => navigate(-1)} className="text-blue-600 hover:underline text-sm mt-2">Буцах</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-sm p-6 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500">API: {API_BASE_URL}/schools/{school.id}</p>
          <h1 className="text-3xl font-bold text-slate-900">{school.name}</h1>
          <p className="text-sm text-slate-600 mt-1">ID: {school.id}</p>
        </div>
        <button onClick={() => navigate(-1)} className="text-sm text-blue-600 underline">← Буцах</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 grid md:grid-cols-2 gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Тайлбар</h2>
          <p className="text-slate-700 mt-2 leading-relaxed">{school.description || "Тайлбар оруулаагүй."}</p>
        </div>
        <div className="space-y-2 text-sm text-slate-700">
          <p><span className="font-semibold">Вэбсайт:</span> {school.website || "-"}</p>
          <p><span className="font-semibold">Хаяг:</span> {school.address || "-"}</p>
          <p><span className="font-semibold">Утас:</span> {school.phone || "-"}</p>
        </div>
      </div>
    </div>
  );
}
