import { useState } from "react";
import { useNavigate } from "react-router-dom";

const allCategories = [
  "Инженерчлэл",
  "Мэдээллийн Технологи",
  "Барилга",
  "Уул Уурхай",
  "Хууль",
  "Бизнес",
  "Байгалийн ШУ",
  "Хүмүүнлэг",
  "Санхүү",
  "Эдийн засаг",
  "Менежмент",
  "Маркетинг",
  "Биотехнологи",
  "Эрүүл мэнд",
  "Олон улсын харилцаа",
  "Сэтгэл судлал",
  "Удирдлага",
  "Хэлний боловсрол"
];

export default function SchoolCreate() {
  const navigate = useNavigate();

  const [school, setSchool] = useState({
    name: "",
    tagline: "",
    description: "",
    thumbnail: null,
    categories: [],
    students: 0,
    staff: 0,
    phone: "",
    website: ""
  });

  const [categorySearch, setCategorySearch] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSchool({ ...school, [name]: value });
  };

  const handleCategoryToggle = (category) => {
    if (school.categories.includes(category)) {
      setSchool({
        ...school,
        categories: school.categories.filter((c) => c !== category)
      });
    } else {
      setSchool({ ...school, categories: [...school.categories, category] });
    }
  };

  const handleBannerChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSchool({ ...school, thumbnail: url });
    }
  };

  const handleSave = () => {
    console.log("New school created:", school);
    alert("Шинэ сургууль нэмэгдлээ!");
    navigate("/team1/schools");
  };

  const filteredCategories = allCategories.filter((cat) =>
    cat.toLowerCase().includes(categorySearch.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r shadow-sm p-4">
        <div className="flex flex-col items-center mb-6">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/46/USTM_logo.png"
            alt="Logo"
            className="w-20 h-20 mb-3"
          />
          <h2 className="text-blue-900 text-sm font-semibold">LMS Admin Panel</h2>
        </div>

        <nav className="space-y-2">
          <a
            href="/team1/schools"
            className="block px-3 py-2 rounded-md hover:bg-blue-100 text-gray-700 text-sm"
          >
            Сургуулиуд
          </a>
          <a
            href="/team1/schools/create"
            className="block px-3 py-2 rounded-md hover:bg-blue-100 text-gray-700 text-sm"
          >
            Шинэ сургууль нэмэх
          </a>
        </nav>
      </aside>

      {/* Main Form */}
      <main className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-6">Шинэ сургууль нэмэх</h1>

      <section className="mb-6">
          <h2 className="font-semibold mb-2">Баннер зураг</h2>
          <input type="file" onChange={handleBannerChange} />
        </section>
        {school.thumbnail && (
          <div className="mb-2">
              <img
              src={school.thumbnail}
              alt="Banner Preview"
              className="w-full h-64 object-cover rounded-lg shadow-sm"
          />
        </div>
       )}

        <section className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-semibold">Нэр</label>
            <input
              type="text"
              name="name"
              value={school.name}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-lg"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Товч Тайлбар</label>
            <input
              type="text"
              name="tagline"
              value={school.tagline}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-lg"
            />
          </div>
        </section>

        {/* Description */}
        <section className="mb-6">
          <label className="block mb-2 font-semibold">Товч Танилцуулга</label>
          <textarea
            name="description"
            value={school.description}
            onChange={handleInputChange}
            className="w-full p-3 border rounded-lg"
            rows={5}
          />
        </section>

        <section className="mb-6">
          <h2 className="font-semibold mb-2">Сургалтын Ангиллууд</h2>
          <input
            type="text"
            placeholder="Ангиллыг хайх..."
            value={categorySearch}
            onChange={(e) => setCategorySearch(e.target.value)}
            className="w-full p-2 mb-2 border rounded-lg"
          />
          <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
            {filteredCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryToggle(cat)}
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  school.categories.includes(cat)
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-gray-500 text-sm mt-1">
            Сонгогдсон ангиллууд: {school.categories.join(", ")}
          </p>
        </section>

        {/* Statistics */}
        <section className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-semibold">Оюутнууд</label>
            <input
              type="number"
              name="students"
              value={school.students}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-lg"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Багш, Ажилчид</label>
            <input
              type="number"
              name="staff"
              value={school.staff}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-lg"
            />
          </div>
        </section>

        {/* Contact */}
        <section className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-semibold">Утас</label>
            <input
              type="text"
              name="phone"
              value={school.phone}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-lg"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Вэб сайт</label>
            <input
              type="text"
              name="website"
              value={school.website}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-lg"
            />
          </div>
        </section>

        <button
          onClick={handleSave}
          className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Хадгалах
        </button>
      </main>
    </div>
  );
}