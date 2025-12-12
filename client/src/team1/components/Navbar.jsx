import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinkStyle = ({ isActive }) =>
  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors " +
  (isActive ? "bg-white text-blue-700" : "text-white/80 hover:bg-blue-500/30 hover:text-white");

const NAV_ITEMS = [
  { to: "/team1/dashboard", label: "Самбар", roles: null },
  { to: "/team1/courses", label: "Хичээлүүд", roles: null },
  { to: "/team1/courses/create", label: "Шинэ хичээл", roles: ["admin", "schooladmin", "schoolteacher"] },
  { to: "/team1/categories", label: "Ангилал", roles: null },
  { to: "/team1/schools", label: "Сургуулиуд", roles: ["admin", "schooladmin"] },
  { to: "/team1/report", label: "Тайлан", roles: ["admin", "schooladmin"] },
  { to: "/team1/users", label: "Хэрэглэгчид", roles: ["admin"] },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-blue-600 text-white flex flex-col shadow-lg">
      <div className="h-16 flex items-center justify-between px-4 border-b border-blue-500/40">
        <div>
          <h1 className="text-lg font-bold">🎓 LMS Team1</h1>
          <p className="text-xs text-white/70">{user.email}</p>
        </div>
        <button onClick={logout} className="text-xs underline">Гарах</button>
      </div>
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {NAV_ITEMS.filter((item) => !item.roles || item.roles.includes(user.role)).map((item) => (
          <NavLink key={item.to} to={item.to} className={navLinkStyle}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
