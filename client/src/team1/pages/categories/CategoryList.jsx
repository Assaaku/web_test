import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useCourses } from "../courses/_useCourses"; // ← adjust if your hook lives elsewhere

export default function CategoryList() {
    const navigate = useNavigate();
    const { all, remove } = useCourses();
    const [searchParams, setSearchParams] = useSearchParams();

    const [q, setQ] = useState("");
    const activeCategory = searchParams.get("category"); // keep parity with Courses page

    // Always read fresh list from the single source of truth
    const courses = useMemo(() => all(), [all]);

    // Build category -> courses map (keeps “(Uncategorized)” too)
    const byCategory = useMemo(() => {
        const map = new Map();
        for (const c of courses) {
            const key = c.category?.trim() || "(Uncategorized)";
            if (!map.has(key)) map.set(key, []);
            map.get(key).push(c);
        }
        // optional filter by ?category=
        if (activeCategory && map.has(activeCategory)) {
            return new Map([[activeCategory, map.get(activeCategory)]]);
        }
        return map;
    }, [courses, activeCategory]);

    // Text search across name/code/teacher/semester/category
    const filteredByCategory = useMemo(() => {
        const query = q.trim().toLowerCase();
        if (!query) return byCategory;
        const map = new Map();
        for (const [cat, list] of byCategory.entries()) {
            const keep = list.filter((c) =>
                [c.name, c.code, c.teacher, c.semester, c.category]
                    .filter(Boolean)
                    .some((s) => String(s).toLowerCase().includes(query))
            );
            if (keep.length) map.set(cat, keep);
        }
        return map;
    }, [byCategory, q]);

    const clearCategory = () => {
        searchParams.delete("category");
        setSearchParams(searchParams, { replace: true });
    };

    const handleDelete = (id, name) => {
        if (confirm(`“${name}” устгах уу?`)) {
            remove(id); // hook updates storage
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
            {/* Header (matches Courses page styling) */}
            <div className="flex items-center justify-between">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Ангиллууд</h1>
                <div className="flex gap-2">
                    <Link
                        to="/team1/courses"
                        className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm"
                    >
                        📚 Бүх хичээл
                    </Link>
                    <Link
                        to="/team1/courses/create"
                        className="px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-sm"
                    >
                        ➕ Шинэ хичээл
                    </Link>
                </div>
            </div>

            {/* Filters (same feel as Courses page) */}
            <div className="bg-white rounded-xl shadow-sm p-4">
                <div className="flex flex-wrap items-center gap-2">
                    <input
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="Хайх… (нэр, код, багш, семестр)"
                        className="border rounded-lg px-3 py-2 text-sm flex-1"
                    />
                    {activeCategory && (
                        <div className="flex items-center gap-2 text-sm bg-slate-100 border rounded-lg px-2 py-1">
                            <span className="text-slate-700">Ангилал:</span>
                            <span className="font-medium text-slate-900">{activeCategory}</span>
                            <button
                                className="text-rose-600 hover:underline"
                                onClick={clearCategory}
                                title="Шүүлтүүр арилгах"
                            >
                                ✕
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Category sections with course items (like Courses tab items) */}
            {filteredByCategory.size === 0 ? (
                <p className="text-slate-500 italic">
                    Хичээл олдсонгүй.{" "}
                    <Link to="/team1/courses/create" className="text-blue-600 hover:underline">
                        Шинэ хичээл үүсгэх
                    </Link>
                </p>
            ) : (
                Array.from(filteredByCategory.entries())
                    .sort(([a], [b]) => a.localeCompare(b))
                    .map(([cat, list]) => (
                        <section key={cat} className="space-y-3">
                            {/* Category header w/ count and “Харах” link to courses page */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <h2 className="text-lg font-semibold text-slate-900">{cat}</h2>
                                    <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                    {list.length}
                  </span>
                                </div>
                                <Link
                                    to={`/team1/courses?category=${encodeURIComponent(cat)}`}
                                    className="text-blue-600 text-sm hover:underline"
                                >
                                    Харах
                                </Link>
                            </div>

                            {/* Course items (identical pattern to Courses page) */}
                            <ul className="space-y-3">
                                {list.map((x) => (
                                    <li
                                        key={x.id}
                                        onClick={() => navigate(`/team1/courses/${x.id}`)}
                                        className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50 border rounded-xl p-4 hover:bg-blue-50 cursor-pointer transition"
                                    >
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-slate-800">
                                                {x.name}{" "}
                                                {x.clone_id && (
                                                    <span className="text-xs text-slate-500 ml-1">🧬 Clone</span>
                                                )}
                                            </h3>
                                            <p className="text-sm text-slate-600">
                                                {x.code} — {x.teacher} — {x.semester}
                                            </p>
                                            {x.category && (
                                                <p className="text-xs text-slate-500 mt-1">Ангилал: {x.category}</p>
                                            )}
                                        </div>

                                        <div onClick={(e) => e.stopPropagation()} className="flex gap-3">
                                            <Link
                                                to={`/team1/courses/${x.id}/edit`}
                                                className="text-amber-600 hover:underline text-sm"
                                            >
                                                Засах
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(x.id, x.name)}
                                                className="text-rose-600 hover:underline text-sm"
                                            >
                                                Устгах
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))
            )}
        </div>
    );
}
