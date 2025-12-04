import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { login, user, error } = useAuth();
  const [email, setEmail] = useState("admin@must.edu.mn");
  const [password, setPassword] = useState("123");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (user) {
      navigate(location.state?.from?.pathname || "/team1/dashboard", { replace: true });
    }
  }, [user, navigate, location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setFormError("Имэйл, нууц үгээ бөглөнө үү.");
      return;
    }
    setFormError("");
    setLoading(true);
    const ok = await login(email, password);
    setLoading(false);
    if (ok) {
      navigate(location.state?.from?.pathname || "/team1/dashboard", { replace: true });
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-md p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Team1 LMS нэвтрэх</h1>
        <p className="text-sm text-slate-600">Имэйл, нууц үгийг ашиглан системд нэвтэрнэ.</p>
      </div>

      <form className="space-y-3" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <label className="text-sm text-slate-700">Имэйл</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="w-full border rounded-lg px-3 py-2"
            placeholder="admin@must.edu.mn"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm text-slate-700">Нууц үг</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="w-full border rounded-lg px-3 py-2"
            placeholder="123"
          />
        </div>

        {formError && <p className="text-rose-600 text-sm">{formError}</p>}
        {error && <p className="text-rose-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Нэвтэрч байна..." : "Нэвтрэх"}
        </button>
      </form>

      <div className="text-xs text-slate-500 space-y-1">
        <p>Туршилтын хэрэглэгчид (нууц үг бүгд 123):</p>
        <p>admin@must.edu.mn • user@must.edu.mn • schooladmin@must.edu.mn</p>
        <p>schoolteacher@must.edu.mn • schoolstudent@must.edu.mn</p>
      </div>
    </div>
  );
}
