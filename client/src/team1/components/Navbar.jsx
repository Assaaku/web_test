import { NavLink } from "react-router-dom";

const navLinkStyle = ({ isActive }) =>
  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors " +
  (isActive
    ? "bg-blue-100 text-blue-700"
    : "text-white/80 hover:bg-blue-500/30 hover:text-white");

export default function Navbar() {
  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-blue-600 text-white flex flex-col shadow-lg">
        <div className="h-16 flex items-center justify-center border-b border-blue-500/40">
            <h1 className="text-lg font-bold flex items-center gap-2">
            🎓 Хичээлийн систем
            </h1>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            <NavLink to="/team1/courses" className={navLinkStyle}>📚 Хичээлүүд</NavLink>
            <NavLink to="/team1/courses/create" className={navLinkStyle}>🆕 Шинэ бүртгэл</NavLink>
            <NavLink to="/team1/categories" className={navLinkStyle}>🏷️ Ангилал</NavLink>
            <NavLink to="/team1/courses/1/report" className={navLinkStyle}>📈 Тайлан</NavLink>
        </nav>
      
        </aside>
  );
}
