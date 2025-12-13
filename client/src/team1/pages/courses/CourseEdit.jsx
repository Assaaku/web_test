import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCourses } from "./_useCourses";

const toDateInput = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
};

export default function CourseEdit() {
  const params = useParams();
  const courseId = params.course_id || params.courseId;
  const { get, update } = useCourses();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!courseId) {
      setError("Курсийн ID олдсонгүй.");
      setLoading(false);
      return;
    }
    const loadCourse = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await get(courseId);
        setForm({
          ...data,
          start_date: toDateInput(data.start_on || data.start_date),
          end_date: toDateInput(data.end_on || data.end_date),
        });
      } catch (err) {
        setError("Хичээл уншихад алдаа гарлаа.");
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [courseId]);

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
        picture: ev.target.result,
      }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form?.name || !form?.code) {
      alert("⚠️ Хичээлийн нэр болон кодыг бөглөнө үү!");
      return;
    }

    try {
      setSaving(true);
      const payload = {
        name: form.name,
        code: form.code,
        description: form.description,
        teacher: form.teacher,
        credit: form.credit,
        format: form.format,
        category_id: form.category_id || form.category,
        start_on: form.start_date,
        end_on: form.end_date,
        picture: form.picture,
        syllabus: form.syllabus,
      };
      await update(courseId, payload);
      alert("✅ Хичээл амжилттай шинэчлэгдлээ!");
      navigate(`/team1/courses/${courseId}`);
    } catch (err) {
      alert("Шинэчлэх үед алдаа гарлаа. Эрхээ шалгана уу.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="p-6">Түр хүлээнэ үү...</p>;
  if (error || !form)
    return (
      <div className="p-6 text-center">
        <p className="text-rose-500 mb-3">{error || "Хичээл олдсонгүй."}</p>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 space-y-4">
      <h2 className="text-xl font-semibold text-slate-800">✏️ Хичээлийн мэдээлэл засах</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-3">
          <input name="code" value={form.code} onChange={handleChange} placeholder="Хичээлийн код" className="border rounded-lg px-3 py-2" />
          <input name="name" value={form.name} onChange={handleChange} placeholder="Хичээлийн нэр" className="border rounded-lg px-3 py-2" />
          <input name="teacher" value={form.teacher} onChange={handleChange} placeholder="Багшийн нэр" className="border rounded-lg px-3 py-2" />
          <input name="credit" type="number" value={form.credit} onChange={handleChange} placeholder="Кредит" className="border rounded-lg px-3 py-2" />
          <select name="semester" value={form.semester} onChange={handleChange} className="border rounded-lg px-3 py-2">
            <option>Намар</option><option>Хавар</option><option>Зун</option>
          </select>
          <select name="format" value={form.format} onChange={handleChange} className="border rounded-lg px-3 py-2">
            <option>Лекц</option><option>Лаб</option><option>Семинар</option><option>Лекц + Лаб + Семинар</option>
          </select>
          <input name="category" value={form.category} onChange={handleChange} placeholder="Ангилал (ж: CS, AI...)" className="border rounded-lg px-3 py-2 md:col-span-2" />
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">📅 Эхлэх огноо</label>
            <input type="date" name="start_date" value={form.start_date} onChange={handleChange} className="border rounded-lg px-3 py-2 w-full" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">📅 Дуусах огноо</label>
            <input type="date" name="end_date" value={form.end_date} onChange={handleChange} className="border rounded-lg px-3 py-2 w-full" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">🖼 Зураг</label>
          <input type="file" accept="image/*" onChange={handleImage} className="border rounded-lg px-3 py-2 w-full" />
          {form.picture && <img src={form.picture} alt="Preview" className="mt-2 w-32 h-24 rounded object-cover border" />}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">📎 Силлабус файл</label>
          <input type="file" accept=".pdf,.doc,.docx" onChange={handleSyllabus} className="border rounded-lg px-3 py-2 w-full" />
          {form.syllabus && <p className="text-sm text-emerald-600 mt-1">✅ {form.syllabus.name}</p>}
        </div>

        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Хичээлийн тайлбар..." rows="4" className="border rounded-lg w-full px-3 py-2" />

        <button type="submit" disabled={saving} className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 w-full disabled:opacity-60">
          {saving ? "Хадгалж байна..." : "💾 Хадгалах"}
        </button>
      </form>
    </div>
  );
}
