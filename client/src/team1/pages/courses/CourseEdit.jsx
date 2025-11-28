import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCourses } from "./_useCourses";

export default function CourseEdit() {
  const { course_id } = useParams();
  const { get, update } = useCourses();
  const navigate = useNavigate();

  const data = get(course_id);
  const [form, setForm] = useState(
    data
      ? { ...data }
      : {
          id: course_id,
          code: "",
          name: "",
          teacher: "",
          credit: 3,
          semester: "Намар",
          format: "Лекц",
          category: "",
          description: "",
          syllabus: null,
          picture: null,
          start_date: "",
          end_date: "",
          clone_id: "",
          status: "Active",
        }
  );

  useEffect(() => {
    if (data) setForm({ ...data }); // ✅ object clone
  }, [course_id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSyllabus = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) =>
      setForm((f) => ({
        ...f,
        syllabus: { name: file.name, data: ev.target.result },
      }));
    reader.readAsDataURL(file);
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) =>
      setForm((f) => ({
        ...f,
        picture: { name: file.name, data: ev.target.result },
      }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.code) {
      alert("⚠️ Хичээлийн нэр болон кодыг бөглөнө үү!");
      return;
    }
    update(course_id, form); // ✅ ID-г string хэлбэрээр
    alert("✅ Хичээл амжилттай шинэчлэгдлээ!");
    navigate(`/team1/courses/${course_id}`);
  };

  if (!data)
    return (
      <div className="bg-white rounded-2xl shadow-md p-6 text-center mt-10">
        <p className="text-slate-600 mb-3">❌ Энэ хичээл олдсонгүй.</p>
        <button
          onClick={() => navigate("/team1/courses")}
          className="text-blue-600 hover:underline text-sm"
        >
          ← Хичээлүүд рүү буцах
        </button>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 space-y-4">
      <h2 className="text-xl font-semibold text-slate-800">✏️ Хичээл засах</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Үндсэн мэдээлэл */}
        <div className="grid md:grid-cols-2 gap-3">
          <input name="code" value={form.code || ""} onChange={handleChange} className="border rounded-lg px-3 py-2" />
          <input name="name" value={form.name || ""} onChange={handleChange} className="border rounded-lg px-3 py-2" />
          <input name="teacher" value={form.teacher || ""} onChange={handleChange} className="border rounded-lg px-3 py-2" />
          <input name="credit" type="number" value={form.credit || ""} onChange={handleChange} className="border rounded-lg px-3 py-2" />
          <select name="semester" value={form.semester || ""} onChange={handleChange} className="border rounded-lg px-3 py-2">
            <option>Намар</option><option>Хавар</option><option>Зун</option>
          </select>
          <select name="format" value={form.format || ""} onChange={handleChange} className="border rounded-lg px-3 py-2">
            <option>Лекц</option><option>Лаб</option><option>Семинар</option><option>Лекц + Лаб + Семинар</option>
          </select>
          <input name="category" value={form.category || ""} onChange={handleChange} placeholder="Ангилал" className="border rounded-lg px-3 py-2 md:col-span-2" />
        </div>

        {/* Силлабус файл */}
        <div>
          <label className="block text-sm font-medium mb-1">📎 Силлабус файл</label>
          <input type="file" accept=".pdf,.doc,.docx" onChange={handleSyllabus} className="border rounded-lg px-3 py-2 w-full" />
          {form.syllabus?.name && (
            <p className="text-sm text-emerald-600 mt-1">✅ {form.syllabus.name}</p>
          )}
        </div>

        {/* Хичээлийн зураг */}
        <div>
          <label className="block text-sm font-medium mb-1">🖼️ Хичээлийн зураг</label>
          <input type="file" accept="image/*" onChange={handleImage} className="border rounded-lg px-3 py-2 w-full" />
          {form.picture?.data && (
            <img src={form.picture.data} alt="Preview" className="mt-2 w-40 rounded-lg border" />
          )}
        </div>

        {/* Огноо + Clone ID */}
        <div className="grid md:grid-cols-3 gap-3">
          <input type="date" name="start_date" value={form.start_date || ""} onChange={handleChange} className="border rounded-lg px-3 py-2 w-full" />
          <input type="date" name="end_date" value={form.end_date || ""} onChange={handleChange} className="border rounded-lg px-3 py-2 w-full" />
          <input name="clone_id" value={form.clone_id || ""} onChange={handleChange} placeholder="CLONE_ID" className="border rounded-lg px-3 py-2 w-full" />
        </div>

        <textarea name="description" value={form.description || ""} onChange={handleChange} placeholder="Хичээлийн тайлбар..." rows="4" className="border rounded-lg w-full px-3 py-2" />

        <select name="status" value={form.status || "Active"} onChange={handleChange} className="border rounded-lg px-3 py-2 w-full">
          <option>Active</option><option>Inactive</option>
        </select>

        <button type="submit" className="bg-amber-500 text-white px-5 py-2 rounded-lg hover:bg-amber-600 w-full">
          💾 Хадгалах
        </button>
      </form>
    </div>
  );
}
