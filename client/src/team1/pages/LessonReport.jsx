import React from "react";
import { useNavigate, useParams } from "react-router-dom";

// --- SVG Icons ---
// Re-using the same icons from EditLesson.jsx for consistency

const IconArrowLeft = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M19 12H5m0 0l7 7-7-7 7-7" />
    </svg>
);

const IconSearch = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);

const IconBell = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
);

const IconMessage = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
);

const IconUser = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

const IconHome = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
);

const IconBookOpen = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
);

const IconClipboard = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    </svg>
);

const IconCheckSquare = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <polyline points="9 11 12 14 22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
);

const IconUsers = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

const IconFileText = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
    </svg>
);

const IconAward = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 17 17 23 15.79 13.88" />
    </svg>
);

const IconChevronDown = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <polyline points="6 9 12 15 18 9" />
    </svg>
);

// --- Main Component ---
const CourseReport = () => {
    const navigate = useNavigate();
    const { course_id } = useParams();

    // Placeholder data
    const stats = [
        { label: "Нийт сурагчид", value: "84" },
        { label: "Дундаж дүн", value: "B+" },
        { label: "Хичээл гүйцэтгэл", value: "72%" },
    ];

    return (
        <div className="flex min-h-screen bg-[#F6F9FB] text-gray-800 font-sans">
            {/* --- Sidebar --- */}
            <aside className="w-64 bg-white shadow-lg flex flex-col items-center py-6 fixed h-full">
                <div className="flex flex-col items-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-[#B0D7FF] flex items-center justify-center mb-3">
                        <IconUser className="w-10 h-10 text-gray-600" />
                    </div>
                    <h2 className="text-lg font-semibold text-gray-800">Уннус Анус</h2>
                    <p className="text-sm text-gray-500">Шинжлэх ухааны багш</p>
                    <p className="text-xs text-gray-400">ШУТИС</p>
                </div>

                <div className="w-full px-6 mb-6">
                    <button className="w-full flex justify-between items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium">
                        <span>Жил сонгоно уу</span>
                        <IconChevronDown />
                    </button>
                </div>

                <nav className="w-full px-6 space-y-2">
                    <NavItem icon={<IconHome />} label="Нүүр хуудас" />
                    <NavItem icon={<IconBookOpen />} label="Хичээлүүд" active />
                    <NavItem icon={<IconClipboard />} label="Шалгалт" />
                    <NavItem icon={<IconCheckSquare />} label="Гэрийн даалгавар" />
                    <NavItem icon={<IconUsers />} label="Сурагч" />
                    <NavItem icon={<IconFileText />} label="Ирц" />
                    <NavItem icon={<IconAward />} label="Дүн" />
                </nav>
            </aside>

            {/* --- Main Content --- */}
            <main className="flex-1 flex flex-col ml-64">
                {/* --- Header --- */}
                <header className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 rounded-full hover:bg-gray-100"
                    >
                        <IconArrowLeft className="text-gray-600" />
                    </button>

                    <div className="flex-1 max-w-lg">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Хайх..."
                                className="w-full p-2 pl-10 border border-gray-200 rounded-lg bg-[#F7F9FC] focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="text-gray-500 hover:text-gray-800">
                            <IconBell />
                        </button>
                        <button className="text-gray-500 hover:text-gray-800">
                            <IconMessage />
                        </button>
                        <div className="w-9 h-9 rounded-full bg-[#B0D7FF] flex items-center justify-center">
                            <IconUser className="w-5 h-5 text-gray-600" />
                        </div>
                    </div>
                </header>

                {/* --- Page Content Area --- */}
                <div className="flex-1 p-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-8">
                        Хичээлийн тайлан, статистик
                    </h1>

                    {/* --- Stats Cards --- */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="bg-white p-6 rounded-xl shadow-md"
                            >
                                <h3 className="text-sm font-medium text-gray-500 mb-2">
                                    {stat.label}
                                </h3>
                                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                            </div>
                        ))}
                    </div>

                    {/* --- Placeholder Charts --- */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-xl shadow-md min-h-[300px]">
                            <h3 className="text-lg font-semibold mb-4">
                                Оюутны идэвхийн график
                            </h3>
                            <div className="flex items-center justify-center h-full text-gray-400">
                                {/* Placeholder for chart library */}
                                Chart goes here
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md min-h-[300px]">
                            <h3 className="text-lg font-semibold mb-4">
                                Даалгаврын дундаж дүн
                            </h3>
                            <div className="flex items-center justify-center h-full text-gray-400">
                                {/* Placeholder for chart library */}
                                Another chart goes here
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// --- Sub-components ---

// Sidebar Navigation Item
const NavItem = ({ icon, label, active = false }) => (
    <a
        href="#"
        className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg ${
            active
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-100"
        }`}
    >
        {React.cloneElement(icon, {
            className: `w-5 h-5 ${active ? "text-white" : "text-gray-500"}`,
        })}
        <span className="font-medium">{label}</span>
    </a>
);

export default CourseReport;