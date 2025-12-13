// src/pages/LessonDetails.jsx
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

const LessonDetailPage = () => {
    const params = useParams();
    const courseId = params.course_id || params.courseId;
    const lessonId = params.lesson_id || params.lessonId;
    const [file, setFile] = useState(null);

    const handleFileChange = (e) => setFile(e.target.files[0]);

    return (
        <div className="flex min-h-screen bg-[#F6F9FB] text-[#1E1E1E]">
            {/* LEFT SIDEBAR (kept as-is) */}
            <aside className="w-60 bg-white shadow-md p-4 space-y-2">
                <img src="/logo.png" alt="Logo" className="w-32 mx-auto mb-4" />
                {Array.from({ length: 9 }).map((_, i) => (
                    <button
                        key={i}
                        className="w-full text-left p-2 rounded-md hover:bg-[#E6F0FF] transition"
                    >
                        {i + 1}-р долоо хоног
                    </button>
                ))}
            </aside>

            {/* MAIN CONTENT */}
            <div className="flex-1 p-6">
                {/* ── NEW: breadcrumb + big title + tabs (added at top) ─────────────── */}
                <nav className="text-sm text-slate-500 flex flex-wrap gap-x-2 gap-y-1 mb-2">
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
                        <button className="px-3 pb-2 text-sm md:text-base text-slate-900 border-b-2 border-blue-600">
                            Хичээл
                        </button>
                        <button className="px-3 pb-2 text-sm md:text-base text-slate-500 hover:text-slate-700">
                            Оролцогчид
                        </button>
                        <button className="px-3 pb-2 text-sm md:text-base text-slate-500 hover:text-slate-700">
                            Үнэлгээ
                        </button>
                        <button className="px-3 pb-2 text-sm md:text-base text-slate-500 hover:text-slate-700">
                            Чадамжууд
                        </button>
                    </div>
                </div>
                {/* ── END of new top block ─────────────────────────────────────────── */}

                {/* EXISTING HEADER (kept) */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-semibold">
                        Lab {lessonId} Getting started on programming
                    </h2>

                    <div className="flex items-center gap-4">
                        <span className="font-medium">Уннус Анус</span>
                        <button className="text-gray-500 text-xl">🔔</button>
                        <button className="text-gray-500 text-xl">👤</button>
                    </div>
                </div>

                {/* LESSON FILES (kept) */}
                <div className="space-y-3 mb-6">
                    <div className="bg-[#3563E9] text-white p-3 rounded-lg font-medium">
                        Лаборатори 1 PDF
                    </div>
                    <div className="bg-[#3563E9] text-white p-3 rounded-lg font-medium">
                        Лабораторийн 1 туршилтын жишээ
                    </div>
                </div>

                {/* STUDENT SUBMISSION SECTION (kept) */}
                <div className="bg-white p-6 rounded-xl shadow space-y-5">
                    <div>
                        <label className="block text-sm font-semibold mb-2">Миний илгээлт</label>
                        <input
                            type="text"
                            placeholder="Төслийн гарчиг"
                            className="w-full border rounded-lg p-3 bg-[#F7F9FC]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-2">
                            Файлаа байршуулах уу
                        </label>
                        <div className="flex items-center gap-3">
                            <input
                                type="file"
                                onChange={handleFileChange}
                                className="hidden"
                                id="fileUpload"
                            />
                            <label
                                htmlFor="fileUpload"
                                className="px-4 py-2 bg-[#3563E9] text-white rounded-lg cursor-pointer hover:bg-[#2b4fc7]"
                            >
                                Файл илгээх
                            </label>
                            {file && <span className="text-sm text-gray-600">{file.name}</span>}
                        </div>
                    </div>

                    {/* BUTTONS (kept) */}
                    <div className="flex justify-between pt-4">
                        <button
                            className="px-5 py-2 border rounded-lg hover:bg-gray-100 transition"
                            onClick={() => window.history.back()}
                        >
                            Буцах
                        </button>
                        <button className="px-6 py-2 bg-[#D28C1C] text-white rounded-lg hover:bg-[#b87a18] transition">
                            Зөвшөөрөх
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LessonDetailPage;
