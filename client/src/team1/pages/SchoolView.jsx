import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function SchoolView() {
  const { school_id } = useParams();
  const navigate = useNavigate();

  const [school, setSchool] = useState(null);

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
      tagline: "Бизнесийн манлайлагчдыг бэлтгэх инновацын төв",
      description:
        "СЭЗИС нь санхүү, эдийн засаг, бизнесийн удирдлагын чиглэлээр мэргэшсэн, ажил олгогчдын хэрэгцээнд нийцсэн боловсрол олгодог улсдаа нэр хүндтэй бизнесийн сургууль. Хэрхэн бодит дата ашиглан шийдвэр гаргах, зах зээлд суурилсан анализ хийх зэрэг чадваруудыг түлхүү хөгжүүлдэг.",
      thumbnail:
        "https://montsame.mn/files/news/2021/10/16347868348331_900x600.jpg",
      categories: [
        "Санхүү",
        "Нягтлан бодох бүртгэл",
        "Эдийн засаг",
        "Маркетинг",
        "Менежмент"
      ],
      staff: 200,
      students: 9000,
      phone: "9988-7766",
      website: "https://www.feub.edu.mn"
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

  useEffect(() => {
    setSchool(mockData[school_id]);
  }, [school_id]);

  if (!school) {
    return (
      <div className="flex items-center justify-center h-screen text-xl">
        Сургуулийн мэдээлэл олдсонгүй...
      </div>
    );
  }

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
            href="/schools"
            className="block px-3 py-2 rounded-md hover:bg-blue-100 text-gray-700 text-sm"
          >
            Сургуулиуд
          </a>
          <a
            href="/schools/create"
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
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">{school.name}</h1>

          <div className="flex items-center space-x-4">
            <span className="font-medium text-gray-800">Уннус Анус</span>
            <img
              src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </header>

        {/* Thumbnail */}
        <div className="rounded-xl overflow-hidden shadow-lg mb-8">
          <img
            src={school.thumbnail}
            className="w-full h-72 object-cover hover:scale-105 transition duration-500"
            alt={school.name}
          />
        </div>

        <p className="text-gray-600 text-lg italic mb-6">{school.tagline}</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-xl font-semibold mb-3">Товч Танилцуулга</h2>
              <p className="text-gray-700 leading-relaxed">{school.description}</p>
            </section>

            {/* Categories */}
            <section className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-xl font-semibold mb-4">Сургалтын Ангиллууд</h2>
              <div className="flex flex-wrap gap-3">
                {school.categories.map((cat, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-xl font-semibold mb-4">Статистик</h2>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">Оюутнууд:</span>
                  <span className="font-semibold">{school.students.toLocaleString()}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-700">Багш, Ажилчид:</span>
                  <span className="font-semibold">{school.staff.toLocaleString()}</span>
                </div>
              </div>
            </section>

            {/* Contact */}
            <section className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-xl font-semibold mb-4">Холбоо барих</h2>

              <div className="space-y-3 text-gray-700">
                <p>📞 {school.phone}</p>
                <p>
                  🌐{" "}
                  <a
                    href={school.website}
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    {school.website}
                  </a>
                </p>
              </div>
            </section>

            <button
              onClick={() => navigate(`/schools/${school.id}/edit`)}
              className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Засах
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}