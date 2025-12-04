import { useState } from "react";

export default function SchoolReport() {
  const [selectedSchool, setSelectedSchool] = useState(null);

  const schools = [
    {
      id: 1,
      name: "Шинжлэх Ухаан Технологийн Их Сургууль",
      students: 15000,
      undergrad: 12000,
      graduate: 3000,
      domestic: 14000,
      international: 1000,
      staff: 320,
      categories: ["Инженерчлэл", "Мэдээллийн Технологи", "Барилга", "Уул Уурхай"],
      departments: ["Компьютерийн ШУ", "Механик инженерчлэл", "Электрон инженерчлэл", "Барилгын инженерчлэл"],
      infrastructure: { classrooms: 120, labs: 35, library: true, dorms: 4, internet: "Fiber 1Gbps" },
      description:
        "ШУТИС нь Монгол улсын инженер, технологийн салбарт тэргүүлэх боловсролын төв бөгөөд олон улсын стандартын хөтөлбөрүүдийг санал болгодог. Судалгааны чиглэлээр тэргүүлэх төдийгүй, инновац, стартап хөгжүүлэх тал дээр ихээхэн анхаарал хандуулдаг. Оюутнууд нь бодит төслүүд дээр ажиллаж, үйлдвэрлэлийн салбарт шууд холбогддог боломжтой.",
    },
    {
      id: 2,
      name: "Монгол Улсын Их Сургууль",
      students: 20000,
      undergrad: 15000,
      graduate: 5000,
      domestic: 19000,
      international: 1000,
      staff: 500,
      categories: ["Хууль", "Бизнес", "Байгалийн ШУ", "Хүмүүнлэг"],
      departments: ["Хууль", "Бизнес", "Математик", "Физик", "Философи"],
      infrastructure: { classrooms: 150, labs: 40, library: true, dorms: 6, internet: "Fiber 500Mbps" },
      description:
        "МУИС нь Монголын хамгийн том академик төв бөгөөд судалгаанд тулгуурласан боловсролыг эрхэмлэдэг. Байгалийн шинжлэх ухаан, хууль, бизнес, хүмүүнлэгийн чиглэлээр мэргэшсэн олон тэнхим, лаборатори, номын сантай. Оюутнууд нь олон улсын солилцооны хөтөлбөрт хамрагдах боломжтой.",
    },
    {
      id: 3,
      name: "Санхүү Эдийн Засгийн Их Сургууль",
      students: 9000,
      undergrad: 7000,
      graduate: 2000,
      domestic: 8500,
      international: 500,
      staff: 200,
      categories: ["Санхүү", "Эдийн засаг", "Бизнес", "Менежмент", "Маркетинг"],
      departments: ["Санхүү", "Бизнес", "Эдийн засаг", "Менежмент", "Маркетинг"],
      infrastructure: { classrooms: 60, labs: 10, library: true, dorms: 2, internet: "Fiber 300Mbps" },
      description:
        "СЭЗИС нь Монгол дахь бизнесийн боловсролын тэргүүлэгч төв бөгөөд оюутнуудыг зах зээлд нийцсэн чадвартай бизнесийн мэргэжилтэн болгон бэлтгэдэг. Хувийн салбар болон олон улсын төслүүд дээр практик туршлага олгодог, судалгааны чиглэлээр мэргэшсэн багш нараар удирдуулсан сургалтын орчинтой.",
    },
    {
      id: 4,
      name: "Хөдөө Аж Ахуйн Их Сургууль",
      students: 8500,
      undergrad: 7000,
      graduate: 1500,
      domestic: 8300,
      international: 200,
      staff: 220,
      categories: ["Хөдөө аж ахуй", "Мал аж ахуй", "Биотехнологи", "Экологи"],
      departments: ["Хөдөө аж ахуй", "Мал аж ахуй", "Биотехнологи", "Экологи"],
      infrastructure: { classrooms: 70, labs: 20, library: true, dorms: 3, internet: "Fiber 200Mbps" },
      description:
        "ХААИС нь хөдөө аж ахуй, биотехнологи, экологийн чиглэлээр мэргэшсэн сургалтын төв бөгөөд практик болон судалгааны сургалтыг хослуулдаг. Мал аж ахуй, ургамлын аж ахуй, био технологийн лабораториудтай бөгөөд олон улсын төслүүдэд оролцох боломжтой.",
    },
    {
      id: 5,
      name: "Анагаахын Шинжлэх Ухааны Үндэсний Их Сургууль",
      students: 10000,
      undergrad: 8000,
      graduate: 2000,
      domestic: 9800,
      international: 200,
      staff: 300,
      categories: ["Эрүүл мэнд", "Анагаах ухаан", "Эм зүй", "Нийгмийн эрүүл мэнд"],
      departments: ["Эрүүл мэнд", "Эм зүй", "Нийгмийн эрүүл мэнд", "Судалгаа"],
      infrastructure: { classrooms: 80, labs: 25, library: true, dorms: 5, internet: "Fiber 500Mbps" },
      description:
        "АШУҮИС нь Монголын эрүүл мэндийн салбарын тэргүүлэгч төв бөгөөд эмч, эм зүйч, эрүүл мэндийн ажилтныг бэлтгэдэг. Судалгааны төвтэй, орчин үеийн лабораториудтай бөгөөд олон улсын эмнэлгийн туршлага солилцох хөтөлбөрт хамрагдах боломжтой.",
    },
    {
      id: 6,
      name: "Олон Улсын Улаанбаатарын Их Сургууль",
      students: 4500,
      undergrad: 3500,
      graduate: 1000,
      domestic: 4300,
      international: 200,
      staff: 180,
      categories: ["Бизнес", "Олон улсын харилцаа", "Инженерчлэл", "Компьютерын ШУ", "Сэтгэл судлал"],
      departments: ["Бизнес", "Инженерчлэл", "Компьютерын ШУ", "Сэтгэл судлал", "Олон улсын харилцаа"],
      infrastructure: { classrooms: 50, labs: 15, library: true, dorms: 2, internet: "Fiber 300Mbps" },
      description:
        "ОУУИС нь олон улсын боловсролын стандарт, солилцооны боломж бүхий хувийн их сургууль юм. Оюутнууд нь олон улсын төслүүд, стажиралт, инновацын сургалтанд оролцох боломжтой.",
    },
    {
      id: 7,
      name: "Монгол Улсын Боловсролын Их Сургууль",
      students: 12000,
      undergrad: 10000,
      graduate: 2000,
      domestic: 11800,
      international: 200,
      staff: 250,
      categories: ["Боловсрол", "Хүмүүнлэг", "Хэлний боловсрол", "Сургалтын технологи"],
      departments: ["Боловсрол", "Хүмүүнлэг", "Хэлний боловсрол", "Сургалтын технологи"],
      infrastructure: { classrooms: 90, labs: 20, library: true, dorms: 4, internet: "Fiber 400Mbps" },
      description:
        "МУБИС нь багш бэлтгэх, боловсролын судалгаа хөгжүүлэх чиглэлээр мэргэшсэн их сургууль. Оюутнууд нь багш, судлаач мэргэжилтнүүдтэй туршлага солилцож, инновацын сургалтад хамрагддаг.",
    },
    {
      id: 8,
      name: "Их Засаг их сургууль Чингис Хаан",
      students: 7000,
      undergrad: 5000,
      graduate: 2000,
      domestic: 6800,
      international: 200,
      staff: 180,
      categories: ["Хууль", "Олон улсын харилцаа", "Бизнес", "Удирдлага", "Эрх зүй"],
      departments: ["Хууль", "Бизнес", "Олон улсын харилцаа", "Удирдлага", "Эрх зүй"],
      infrastructure: { classrooms: 60, labs: 10, library: true, dorms: 3, internet: "Fiber 250Mbps" },
      description:
        "Их Засаг их сургууль нь практик, олон улсын сургалтын орчинтой хувийн их сургууль. Хууль, бизнес, олон улсын харилцааны чиглэлээр мэргэшсэн, зах зээлд нийцсэн сургалтын хөтөлбөрүүдтэй.",
    },
    {
      id: 9,
      name: "Гурван Тамир Дээд Сургууль",
      students: 4000,
      undergrad: 3500,
      graduate: 500,
      domestic: 3900,
      international: 100,
      staff: 120,
      categories: ["Бизнес", "Менежмент", "Хууль", "Мэдээллийн технологи"],
      departments: ["Бизнес", "Менежмент", "Хууль", "Мэдээллийн технологи"],
      infrastructure: { classrooms: 40, labs: 5, library: true, dorms: 1, internet: "Fiber 100Mbps" },
      description:
        "Гурван Тамир дээд сургууль нь практикт суурилсан хувийн боловсролын төв. Оюутнууд нь бизнес, менежмент, IT, хууль эрх зүйн чиглэлээр мэргэшдэг. Практик дадлага, судалгаанд анхаарал хандуулдаг.",
    },
  ];

  const handleSchoolChange = (e) => {
    const school = schools.find((s) => s.id === parseInt(e.target.value));
    setSelectedSchool(school);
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
          <a href="/team1/schools" className="block px-3 py-2 rounded-md hover:bg-blue-100 text-gray-700 text-sm">
            Сургуулиуд
          </a>
          <a href="/team1/schools/create" className="block px-3 py-2 rounded-md hover:bg-blue-100 text-gray-700 text-sm">
            Шинэ сургууль нэмэх
          </a>
          <a href="/team1/report" className="block px-3 py-2 rounded-md hover:bg-blue-100 text-gray-700 text-sm">
            Тайлан
          </a>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Сургуулийн Тайлан</h1>
          <div className="flex items-center space-x-4">
            <span className="font-medium text-gray-800">Уннус Анус</span>
            <img
              src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </header>

        {/* School Selection */}
        <section className="mb-6">
          <label className="block mb-2 font-semibold text-gray-700">Сургуулийг сонгоно уу:</label>
          <select
            className="w-full p-3 border rounded-lg bg-white"
            onChange={handleSchoolChange}
            defaultValue=""
          >
            <option value="" disabled>Сонгох...</option>
            {schools.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </section>

        {/* School Report */}
        {selectedSchool && (
          <>
            <section className="bg-white p-6 rounded-xl shadow-sm border mb-6">
              <h2 className="text-xl font-semibold mb-4">Товч Танилцуулга</h2>
              <p className="text-gray-700 leading-relaxed">{selectedSchool.description}</p>
            </section>

            <section className="bg-white p-6 rounded-xl shadow-sm border mb-6">
              <h2 className="text-xl font-semibold mb-4">Товч Статистик</h2>
              <div className="space-y-3">
                <div className="flex justify-between"><span>Суралцаж буй оюутнууд:</span><span className="font-semibold">{selectedSchool.students.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>- Бакалаврын:</span><span>{selectedSchool.undergrad.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>- Магистр:</span><span>{selectedSchool.graduate.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>Дотоодын:</span><span>{selectedSchool.domestic.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>Гадаадын:</span><span>{selectedSchool.international.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>Багш, ажилчид:</span><span className="font-semibold">{selectedSchool.staff.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>Сургалтын Ангиллууд:</span><span>{selectedSchool.categories.join(", ")}</span></div>
              </div>
            </section>

            <section className="bg-white p-6 rounded-xl shadow-sm border mb-6">
              <h2 className="text-xl font-semibold mb-4">Хэлтэс, Тэнхимүүд</h2>
              <ul className="list-disc pl-5 text-gray-700">
                {selectedSchool.departments.map((dept, index) => <li key={index}>{dept}</li>)}
              </ul>
            </section>

            <section className="bg-white p-6 rounded-xl shadow-sm border mb-6">
              <h2 className="text-xl font-semibold mb-4">Сургуулийн Дэд Бүтэц</h2>
              <div className="space-y-2 text-gray-700">
                <p>Ангийн танхим: {selectedSchool.infrastructure.classrooms}</p>
                <p>Лаборатори: {selectedSchool.infrastructure.labs}</p>
                <p>Номын сан: {selectedSchool.infrastructure.library ? "Байгаа" : "Байхгүй"}</p>
                <p>Оюутны дотуур байр: {selectedSchool.infrastructure.dorms}</p>
                <p>Интернетийн хурд: {selectedSchool.infrastructure.internet}</p>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}