// src/pages/LessonReport.jsx
import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function LessonReport() {
    const navigate = useNavigate();
    const { course_id } = useParams();
    const [tab, setTab] = useState("Хичээл");

    // ── demo stats (wire these to real data later) ───────────────────────────────
    const stats = [
        { label: "Нийт сурагч", value: 84 },
        { label: "Дундаж дүн", value: "B+" },
        { label: "Гүйцэтгэл", value: "72%" },
    ];

    const topLessons = [
        { id: "1-1", title: "Лекц 1", avg: "92%", submissions: 81 },
        { id: "1-2", title: "Семинар 1", avg: "88%", submissions: 79 },
        { id: "1-3", title: "Лаборатори 1", avg: "85%", submissions: 77 },
    ];

    const atRisk = [
        { name: "Оюутан 1", missed: 3, avg: "58%" },
        { name: "Оюутан 2", missed: 2, avg: "61%" },
        { name: "Оюутан 3", missed: 2, avg: "64%" },
    ];

    // simple helper for tabs
    const Tab = ({ name }) => {
        const active = tab === name;
        return (
            <button
                onClick={() => setTab(name)}
                className={[
                    "px-3 pb-2 text-sm md:text-base",
                    active
                        ? "text-slate-900 border-b-2 border-blue-600"
                        : "text-slate-500 hover:text-slate-700"
                ].join(" ")}
                aria-current={active ? "page" : undefined}
            >
                {name}
            </button>
        );
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
            {/* ───────────────── Masthead (breadcrumb-like “folder” path) ───────────── */}
            <nav className="text-sm text-slate-500 flex flex-wrap gap-x-2 gap-y-1">
                <Link to="#" className="hover:underline">
                    Бакалаврын сургалт
                </Link>
                <span>/</span>
                <Link to="#" className="hover:underline">
                    Мэдээллийн технологийн салбар
                </Link>
                <span>/</span>
                <Link to="#" className="hover:underline">
                    2025-2026 оны хичээлийн жил
                </Link>
                <span>/</span>
                <span className="text-slate-700">Намрын улирал</span>
            </nav>

            {/* Title like the screenshot */}
            <div className="flex items-start justify-between">
                <h1 className="text-[26px] md:text-[32px] font-bold text-slate-900">
                    Веб систем ба технологи
                </h1>
            </div>

            {/* Tabs row */}
            <div className="border-b border-slate-200">
                <div className="flex items-center gap-5">
                    <Tab name="Хичээл" />
                    <Tab name="Оролцогчид" />
                    <Tab name="Үнэлгээ" />
                    <Tab name="Чадамжууд" />
                </div>
            </div>

            {/* ───────────────── Page actions (only for Lessons tab) ───────────────── */}
            {tab === "Хичээл" && (
                <div className="bg-white rounded-2xl shadow-md p-4 flex flex-wrap gap-2">
                    <button
                        onClick={() => navigate(-1)}
                        className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm"
                        aria-label="Буцах"
                    >
                        ← Буцах
                    </button>
                    <Link
                        to={`/courses/${course_id}/lessons`}
                        className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm"
                    >
                        📚 Хичээлүүдийн жагсаалт
                    </Link>
                    <Link
                        to={`/courses/${course_id}/lessons/create`}
                        className="px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-sm"
                    >
                        ➕ Шинэ хичээл нэмэх
                    </Link>
                </div>
            )}

            {/* ───────────────── Tab contents ──────────────────────────────────────── */}
            {tab === "Хичээл" && (
                <>
                    {/* KPI cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {stats.map((s) => (
                            <div
                                key={s.label}
                                className="bg-white rounded-2xl shadow-md p-5 flex flex-col"
                            >
                                <span className="text-sm text-slate-500">{s.label}</span>
                                <span className="mt-1 text-3xl font-semibold text-slate-900">
                  {s.value}
                </span>
                            </div>
                        ))}
                    </div>

                    {/* Chart placeholders (drop in Recharts later) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white rounded-2xl shadow-md p-6 min-h-[260px]">
                            <h3 className="text-lg font-semibold mb-3">Идэвхийн өөрчлөлт</h3>
                            <div className="h-[180px] flex items-center justify-center text-slate-400">
                                Chart placeholder
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-md p-6 min-h-[260px]">
                            <h3 className="text-lg font-semibold mb-3">Даалгаврын дундаж дүн</h3>
                            <div className="h-[180px] flex items-center justify-center text-slate-400">
                                Chart placeholder
                            </div>
                        </div>
                    </div>

                    {/* Top lessons table */}
                    <div className="bg-white rounded-2xl shadow-md p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold">Сайн гүйцэтгэлтэй хичээлүүд</h3>
                            <Link
                                to={`/courses/${course_id}/lessons`}
                                className="text-blue-600 text-sm hover:underline"
                            >
                                Бүгдийг харах
                            </Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-sm">
                                <thead className="text-left text-slate-500">
                                <tr>
                                    <th className="py-2 pr-4">Хичээл</th>
                                    <th className="py-2 pr-4">Дундаж</th>
                                    <th className="py-2 pr-4">Илгээсэн</th>
                                    <th className="py-2 pr-4"></th>
                                </tr>
                                </thead>
                                <tbody className="divide-y">
                                {topLessons.map((x) => (
                                    <tr key={x.id} className="align-middle">
                                        <td className="py-2 pr-4 font-medium text-slate-800">
                                            {x.title}
                                        </td>
                                        <td className="py-2 pr-4">{x.avg}</td>
                                        <td className="py-2 pr-4">{x.submissions}</td>
                                        <td className="py-2 pr-0 text-right">
                                            <div className="flex gap-2 justify-end">
                                                <Link
                                                    to={`/courses/${course_id}/lessons/${x.id}`}
                                                    className="px-3 py-1.5 rounded-lg border hover:bg-slate-50"
                                                >
                                                    Дэлгэрэнгүй
                                                </Link>
                                                <Link
                                                    to={`/courses/${course_id}/lessons/${x.id}/edit`}
                                                    className="px-3 py-1.5 rounded-lg border hover:bg-slate-50"
                                                >
                                                    Засах
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* At-risk students */}
                    <div className="bg-white rounded-2xl shadow-md p-6">
                        <h3 className="text-lg font-semibold mb-4">
                            Эрсдэлтэй сурагчид (ирц/гүйцэтгэл)
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-sm">
                                <thead className="text-left text-slate-500">
                                <tr>
                                    <th className="py-2 pr-4">Нэр</th>
                                    <th className="py-2 pr-4">Тасалсан (7 хоног)</th>
                                    <th className="py-2 pr-4">Дундаж</th>
                                </tr>
                                </thead>
                                <tbody className="divide-y">
                                {atRisk.map((s, i) => (
                                    <tr key={i}>
                                        <td className="py-2 pr-4 font-medium text-slate-800">
                                            {s.name}
                                        </td>
                                        <td className="py-2 pr-4">{s.missed}</td>
                                        <td className="py-2 pr-4">{s.avg}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Footer quick links */}
                    <div className="flex flex-wrap gap-2">
                        <Link
                            to={`/courses/${course_id}/lessons`}
                            className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm"
                        >
                            ← Хичээлүүд рүү буцах
                        </Link>
                        <Link
                            to={`/courses/${course_id}/lessons/create`}
                            className="px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-sm"
                        >
                            ➕ Шинэ хичээл
                        </Link>
                    </div>
                </>
            )}

            {/* Placeholder bodies for other tabs (keep UI identical to screenshot) */}
            {tab !== "Хичээл" && (
                <div className="bg-white rounded-2xl shadow-md p-8 text-slate-500">
                    {tab} хэсгийн агуулгыг дараа холбоно.
                </div>
            )}
        </div>
    );
}
