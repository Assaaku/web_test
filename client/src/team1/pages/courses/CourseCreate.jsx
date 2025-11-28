import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCourses } from "./_useCourses";

export default function CourseCreate() {
  const { add, schools } = useCourses();
  const navigate = useNavigate();
  const [schoolOptions, setSchoolOptions] = useState([]);
  const [selectedSchoolId, setSelectedSchoolId] = useState("");

  const [form, setForm] = useState({
    code: "",
    name: "",
    teacher: "",
    credit: 3,
    semester: "Намар",
    format: "Лекц",
    category: "",
    description: "",
    start_date: "",
    end_date: "",
    picture: null,
    syllabus: null,
    clone_id: "",
  });

  useEffect(() => {
    const loadSchools = async () => {
      try {
        const items = await schools();
        setSchoolOptions(items);
        const fallback = items?.[0]?.id;
        if (fallback) {
          setSelectedSchoolId(String(fallback));
        } else {
          setSelectedSchoolId("");
        }
      } catch (err) {
        console.error("Сургууль ачаалах үед алдаа гарлаа", err);
      }
    };

    loadSchools();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm((f) => ({
        ...f,
        syllabus: { name: file.name, data: ev.target.result },
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm((f) => ({
        ...f,
        picture: ev.target.result,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.code) {
      alert("⚠️ Хичээлийн нэр болон кодыг бөглөнө үү!");
      return;
    }

    if (!selectedSchoolId) {
      alert("⚠️ Сургууль сонгоно уу!");
      return;
    }

    try {
      await add(form, selectedSchoolId);
      alert("✅ Хичээл амжилттай үүсгэлээ!");
      navigate("/team1/courses");
    } catch (err) {
      alert("Хичээл үүсгэхэд алдаа гарлаа. Серверийн холболтоо шалгана уу.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 space-y-4">
      <h2 className="text-xl font-semibold text-slate-800">➕ Шинэ хичээл үүсгэх</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {schoolOptions.length > 0 ? (
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="school">
              🏫 Сургууль
            </label>
            <select
              id="school"
              value={selectedSchoolId}
              onChange={(e) => setSelectedSchoolId(e.target.value)}
              className="border rounded-lg px-3 py-2 w-full"
            >
              {schoolOptions.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} (ID: {s.id})
                </option>
              ))}
            </select>
          </div>
        ) : (
          <p className="text-slate-500 text-sm">Сургууль олдсонгүй. Эхлээд сургууль нэмнэ үү.</p>
        )}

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
          <input type="file" accept=".pdf,.doc,.docx" onChange={handleFile} className="border rounded-lg px-3 py-2 w-full" />
          {form.syllabus && <p className="text-sm text-emerald-600 mt-1">✅ {form.syllabus.name}</p>}
        </div>

        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Хичээлийн тайлбар..." rows="4" className="border rounded-lg w-full px-3 py-2" />

        <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 w-full">
          💾 Хадгалах
        </button>
      </form>
    </div>
  );
}
