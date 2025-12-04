import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

// Mock data
const mockData = {
  1: {
    id: 1,
    name: "Шинжлэх Ухаан Технологийн Их Сургууль",
    tagline: "Инженер, технологийн төв сургууль",
    description:
      "ШУТИС нь Монгол улсын инженер, технологийн салбарт хамгийн өргөн хүрээтэй хөтөлбөрүүдийг санал болгодог, судалгааны чиглэлээр тэргүүлэгч их сургууль юм.",
    thumbnail:
      "https://www.must.edu.mn/media/uploads/2018/12/12/1_gAUvZGn.jpg",
    categories: ["Инженерчлэл", "Мэдээллийн Технологи", "Барилга", "Уул Уурхай"],
    staff: 320,
    students: 15000,
    phone: "9988-7766",
    website: "https://www.must.edu.mn"
  },
  2: {
    id: 2,
    name: "Монгол Улсын Их Сургууль",
    tagline: "Судалгаа, академик хөгжлийн тэргүүн",
    description:
      "МУИС нь дээд боловсролын судалгаанд тулгуурласан академик орчныг бүрдүүлдэг Монголын хамгийн том төв сургууль юм.",
    thumbnail:
      "https://resource4.sodonsolution.org/unuudur/image/2022/10/06/2izut4p6or4oen2o/2%2010.jpg",
    categories: ["Хууль", "Бизнес", "Байгалийн ШУ", "Хүмүүнлэг"],
    staff: 500,
    students: 20000,
    phone: "9988-7766",
    website: "https://www.num.edu.mn"
  },
  3: {
    id: 3,
    name: "Санхүү Эдийн Засгийн Их Сургууль",
    tagline: "Бизнес, санхүүгийн мэргэжилтэн бэлтгэгч",
    description:
      "СЭЗИС нь санхүү, эдийн засаг, бизнесийн удирдлагын чиглэлээр мэргэшсэн, ажил олгогчдын хэрэгцээнд нийцсэн боловсрол олгодог нэр хүндтэй сургууль юм.",
    thumbnail: "https://upload.wikimedia.org/wikipedia/commons/0/0f/University_of_Finance_and_Economics_%28Mongolia%29.jpg",
    categories: ["Санхүү", "Эдийн засаг", "Бизнес", "Менежмент", "Маркетинг"],
    staff: 200,
    students: 9000,
    phone: "9988-7766",
    website: "https://www.feub.edu.mn"
  },
  4: {
    id: 4,
    name: "Хөдөө Аж Ахуйн Их Сургууль",
    tagline: "Хөдөө аж ахуй, биотехнологийн чиглэл",
    description:
      "ХААИС нь хөдөө аж ахуй, мал аж ахуй, биотехнологи, экологийн салбарт мэргэшсэн мэргэжилтнүүдийг бэлтгэдэг, судалгааны чиглэлээр тэргүүлэгч их сургууль юм.",
    thumbnail: "https://lce.muls.edu.mn/upload_img/60_jil_600.jpg",
    categories: ["Хөдөө аж ахуй", "Мал аж ахуй", "Биотехнологи", "Экологи"],
    staff: 220,
    students: 8500,
    phone: "9988-7766",
    website: "https://www.muls.edu.mn"
  },
  5: {
    id: 5,
    name: "Анагаахын Шинжлэх Ухааны Үндэсний Их Сургууль",
    tagline: "Эрүүл мэнд, анагаахын салбар",
    description:
      "АШУҮИС нь Монгол улсын эрүүл мэнд, анагаахын салбарын мэргэжилтнүүдийг бэлтгэдэг тэргүүлэх их сургууль бөгөөд судалгааны төвтэй.",
    thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/%D0%90%D0%A8%D0%A3%D2%AE%D0%98%D0%A1_%D0%A2%D3%A8%D0%92_%D0%91%D0%90%D0%99%D0%A0.jpg/960px-%D0%90%D0%A8%D0%A3%D2%AE%D0%98%D0%A1_%D0%A2%D3%A8%D0%92_%D0%91%D0%90%D0%99%D0%A0.jpg",
    categories: ["Эрүүл мэнд", "Анагаах ухаан", "Эм зүй", "Нийгмийн эрүүл мэнд"],
    staff: 300,
    students: 10000,
    phone: "9988-7766",
    website: "https://www.amsu.mn"
  },
  6: {
    id: 6,
    name: "Олон Улсын Улаанбаатарын Их Сургууль",
    tagline: "Олон улсын боловсрол",
    description:
      "ОУУИС нь олон улсын хөтөлбөр, солилцооны боломжуудыг санал болгодог, олон улсын боловсролын стандартад нийцсэн хувийн их сургууль юм.",
    thumbnail: "https://iuu.edu.mn/wp-content/uploads/2023/10/Campus-B.jpg",
    categories: ["Бизнес", "Олон улсын харилцаа", "Инженерчлэл", "Компьютерын ШУ", "Сэтгэл судлал"],
    staff: 180,
    students: 4500,
    phone: "9988-7766",
    website: "https://iuu.edu.mn"
  },
  7: {
    id: 7,
    name: "Монгол Улсын Боловсролын Их Сургууль",
    tagline: "Багш, боловсролын мэргэжлийн төв",
    description:
      "МУБИС нь багш бэлтгэх, боловсролын судалгаа хөгжүүлэх чиглэлээр мэргэшсэн, олон жилийн уламжлалтай улсын их сургууль юм.",
    thumbnail: "https://buteel.msue.edu.mn/design/index1_files/blur.jpg",
    categories: ["Боловсрол", "Хүмүүнлэг", "Хэлний боловсрол", "Сургалтын технологи"],
    staff: 250,
    students: 12000,
    phone: "9988-7766",
    website: "https://www.msue.edu.mn"
  },
  8: {
    id: 8,
    name: "Их Засаг их сургууль Чингис Хаан",
    tagline: "Хууль, удирдлага, олон улс",
    description:
      "Их Засаг их сургууль нь хууль, олон улсын харилцаа, бизнесийн чиглэлээр мэргэшсэн, практикт суурилсан сургалтын орчинтой хувийн их сургууль юм.",
    thumbnail: "https://content.ikon.mn/news/2019/4/24/549b1a_TLG_6461_x974.jpg",
    categories: ["Хууль", "Олон улсын харилцаа", "Бизнес", "Удирдлага", "Эрх зүй"],
    staff: 180,
    students: 7000,
    phone: "9988-7766",
    website: "https://www.ikhzasag.edu.mn"
  },
  9: {
    id: 9,
    name: "Гурван Тамир Дээд Сургууль",
    tagline: "Хувийн боловсролын байгууллага",
    description:
      "Гурван Тамир дээд сургууль нь хувийн хэвшлийн боловсрол, мэргэшлийн сургалтын чиглэлээр үйл ажиллагаа явуулдаг, практикт суурилсан сургалтын төв юм.",
    thumbnail: "https://news.mn/wp-content/uploads/2022/07/290644947_2787038164773025_3621531619773459079_n.jpg",
    categories: ["Бизнес", "Менежмент", "Хууль", "Мэдээллийн технологи"],
    staff: 120,
    students: 4000,
    phone: "9988-7766",
    website: "https://gtd.edu.mn"
  }
};

// Predefined category options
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
  "Анагаах ухаан",
  "Нийгмийн эрүүл мэнд",
  "Олон улсын харилцаа",
  "Сэтгэл судлал",
  "Хэлний боловсрол",
  "Сургалтын технологи"
];

export default function SchoolEdit() {
  const { school_id } = useParams();
  const navigate = useNavigate();

  const [school, setSchool] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);

  useEffect(() => {
    const id = parseInt(school_id, 10);
    setSchool(mockData[id]);
    if (mockData[id]) setBannerPreview(mockData[id].thumbnail);
  }, [school_id]);

  if (!school) {
    return (
      <div className="flex items-center justify-center h-screen text-xl">
        Сургуулийн мэдээлэл олдсонгүй...
      </div>
    );
  }

  // Handlers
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
      setBannerPreview(URL.createObjectURL(file));
      setSchool({ ...school, thumbnail: URL.createObjectURL(file) });
    }
  };

  const handleSave = () => {
    // In real app: send updated `school` to backend
    console.log("Saved school data:", school);
    alert("Сургуулийн мэдээлэл хадгалагдлаа!");
    navigate(`/team1/schools/${school.id}`);
  };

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
          <a
           href="/report"
            className="block px-3 py-2 rounded-md hover:bg-blue-100 text-gray-700 text-sm"
             >
               Тайлан
           </a>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-6">Сургууль засварлах: {school.name}</h1>

        {/* Banner */}
        <section className="mb-6">
          <h2 className="font-semibold mb-2">Баннер зураг</h2>
          {bannerPreview && (
            <img
              src={bannerPreview}
              alt="Banner Preview"
              className="w-full h-72 object-cover rounded-lg mb-2"
            />
          )}
          <input type="file" onChange={handleBannerChange} />
        </section>

        {/* Товч Танилцуулга */}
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

        {/* Categories */}
        <section className="mb-6">
          <h2 className="font-semibold mb-2">Сургалтын Ангиллууд</h2>
          <div className="flex flex-wrap gap-2 mb-2">
            {allCategories.map((cat) => (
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
          <p className="text-gray-500 text-sm">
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
