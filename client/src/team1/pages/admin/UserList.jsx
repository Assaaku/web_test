import { useEffect, useState } from "react";
import { fetchUsers } from "../../api/users";

const roleLabels = {
  admin: "Систем админ",
  schooladmin: "Сургуулийн админ",
  schoolteacher: "Багш",
  schoolstudent: "Оюутан",
  user: "Хэрэглэгч",
};

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError("Хэрэглэгчдийн жагсаалтыг ачааллахад алдаа гарлаа.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Хэрэглэгчид</h1>
          <p className="text-slate-500 text-sm">Админ эрхтэй хэрэглэгч бодит API-гаас жагсаалт авч байна.</p>
        </div>
      </div>

      {loading && <p className="text-slate-600">Ачааллаж байна...</p>}
      {error && <p className="text-rose-600">{error}</p>}

      {!loading && !error && (
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2">Нэр</th>
              <th>Имэйл</th>
              <th>Эрх</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b last:border-0">
                <td className="py-2">{u.name || u.full_name || u.email}</td>
                <td>{u.email}</td>
                <td>{roleLabels[u.role] || u.role || u.role_code}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
