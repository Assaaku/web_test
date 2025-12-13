import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function LessonsList() {
    const params = useParams();
    const courseId = params.course_id || params.courseId;
    const navigate = useNavigate();
    const [tab, setTab] = useState("Хичээл");

    // ── existing demo data (keep as-is; wire to real data later) ────────────────
    const weeks = [
        { week: "1-р долоо хоног", lessons: ["Лекц 1", "Семинар 1", "Лаборатори 1"] },
        { week: "2-р долоо хоног", lessons: ["Лекц 2", "Семинар 2", "Лаборатори 2"] },
        { week: "3-р долоо хоног", lessons: ["Лекц 3", "Семинар 3", "Лаборатори 3"] },
    ];

    // helper to create stable example ids until you plug real ids
    const toLessonId = (title, wIdx) => {
        const n = (title.match(/\d+/) || [wIdx + 1])[0];
        return `${wIdx + 1}-${n}`;
    };

    const Tab = ({ name }) => {
        const active = tab === name;
        return (
            <button
                onClick={() => setTab(name)}
                className={[
                    "px-3 pb-2 text-sm md:text-base",
                    active ? "text-slate-900 border-b-2 border-blue-600" : "text-slate-500 hover:text-slate-700",
                ].join(" ")}
                aria-current={active ? "page" : undefined}
            >
                {name}
            </button>
        );
    };

    return (
        <div className="flex min-h-screen bg-[#F6F9FB] text-gray-800">
            {/* ─────────────────────────── Sidebar (kept as-is) ───────────────────── */}
            <aside className="w-64 bg-white border-r shadow-sm p-4">
                <div className="flex flex-col items-start gap-4">
                    <div className="w-full flex items-center gap-2">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/4/46/USTM_logo.png"
                            alt="School Logo"
                            className="w-10 h-10"
                        />
                        <div className="text-sm leading-tight">
                            <div className="text-slate-800 font-semibold">Шинжлэх Ухаан Технологийн</div>
                            <div className="text-slate-500">Сургууль</div>
                        </div>
                    </div>

                    <nav className="w-full">
                        <ul className="space-y-2 text-sm">
                            {weeks.map((w) => (
                                <li key={w.week}>
                                    <a href={`#${w.week}`} className="text-blue-700 hover:underline">
                                        {w.week}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </aside>

            {/* ───────────────────────────── Main (kept as-is) ────────────────────── */}
            <main className="flex-1 p-8">
                {/* ── NEW: breadcrumb + big title + tabs (added at the very top) ───── */}
                <nav className="text-sm text-slate-500 flex flex-wrap gap-x-2 gap-y-1 mb-3">
                    <Link to="#" className="hover:underline">Бакалаврын сургалт</Link>
                    <span>/</span>
                    <Link to="#" className="hover:underline">Мэдээллийн технологийн салбар</Link>
                    <span>/</span>
                    <Link to="#" className="hover:underline">2025-2026 оны хичээлийн жил</Link>
                    <span>/</span>
                    <span className="text-slate-700">Намрын улирал</span>
                </nav>

                <h1 className="text-[26px] md:text-[32px] font-bold text-slate-900">
                    Веб систем ба технологи
                </h1>

                <div className="border-b border-slate-200 mt-2 mb-6">
                    <div className="flex items-center gap-5">
                        <Tab name="Хичээл" />
                        <Tab name="Оролцогчид" />
                        <Tab name="Үнэлгээ" />
                        <Tab name="Чадамжууд" />
                    </div>
                </div>
                {/* ── END of the new top block ──────────────────────────────────────── */}

                {/* Header row (kept as-is) */}
                <header className="bg-white shadow-sm p-4 flex items-center justify-between rounded-xl mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Хичээлийн сэдвийн жагсаалт</h2>
                    <div className="flex items-center space-x-4">
                        <span className="font-medium text-gray-800">Уннус Ануc</span>
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
                            alt="Profile"
                            className="w-10 h-10 rounded-full"
                        />
                    </div>
                </header>

                {/* (Optional) actions for Lessons tab */}
                {tab === "Хичээл" && (
                    <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-2 mb-6">
                        <button
                            onClick={() => navigate(-1)}
                            className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm"
                        >
                            ← Буцах
                        </button>
                        <Link
                            to={`/team1/courses/${courseId}/lessons/create`}
                            className="px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-sm"
                        >
                            ➕ Шинэ хичээл нэмэх
                        </Link>
                    </div>
                )}

                {/* Weeks & lessons list (kept as-is) */}
                <div className="space-y-10">
                    {weeks.map((w, wIdx) => (
                        <section id={w.week} key={w.week} className="bg-gray-50 p-6 rounded-xl">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">{w.week}</h3>
                            <div className="space-y-3">
                                {w.lessons.map((lesson, i) => {
                                    const lesson_id = toLessonId(lesson, wIdx);
                                    return (
                                        <div
                                            key={`${w.week}-${lesson}`}
                                            onClick={() => navigate(`/team1/courses/${courseId}/lessons/${lesson_id}`)}
                                            className="border border-gray-200 rounded-lg px-4 py-3 bg-white hover:shadow-md transition cursor-pointer hover:bg-blue-50"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="font-medium text-slate-900">{lesson}</div>
                                                <div className="flex gap-2">
                                                    <Link
                                                        to={`/team1/courses/${courseId}/lessons/${lesson_id}`}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="text-sm px-3 py-1.5 rounded-lg border hover:bg-slate-50"
                                                    >
                                                        Дэлгэрэнгүй
                                                    </Link>
                                                    <Link
                                                        to={`/team1/courses/${courseId}/lessons/${lesson_id}/edit`}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="text-sm px-3 py-1.5 rounded-lg border hover:bg-slate-50"
                                                    >
                                                        Засах
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    ))}
                </div>
            </main>
        </div>
    );
}
