import { useNavigate } from "react-router-dom";

export default function SchoolsList() {
  const navigate = useNavigate();

  const recommendedSchools = [
    {
      id: 1,
      name: "Шинжлэх Ухаан Технологийн Их Сургууль",
      thumbnail: "https://www.must.edu.mn/media/uploads/2018/12/12/1_gAUvZGn.jpg",
      
    },
    {
      id: 2,
      name: "Монгол Улсын Их Сургууль",
      thumbnail: "https://resource4.sodonsolution.org/unuudur/image/2022/10/06/2izut4p6or4oen2o/2%2010.jpg",
    },
    {
      id: 3,
      name: "Санхүү Эдийн Засгийн Их Сургууль",
      thumbnail: "https://upload.wikimedia.org/wikipedia/commons/0/0f/University_of_Finance_and_Economics_%28Mongolia%29.jpg",
    },
    {
      id: 4,
      name: "Хөдөө Аж Ахуйн Их Сургууль",
      thumbnail: "https://lce.muls.edu.mn/upload_img/60_jil_600.jpg"
    },
    {
      id: 5,
      name: "Анагаахын Шинжлэх Ухааны Үндэсний Их Сургууль",
      thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/%D0%90%D0%A8%D0%A3%D2%AE%D0%98%D0%A1_%D0%A2%D3%A8%D0%92_%D0%91%D0%90%D0%99%D0%A0.jpg/960px-%D0%90%D0%A8%D0%A3%D2%AE%D0%98%D0%A1_%D0%A2%D3%A8%D0%92_%D0%91%D0%90%D0%99%D0%A0.jpg",
    },
    {
      id: 6,
      name: "Олон Улсын Улаанбаатарын Их Сургууль",
      thumbnail: "https://iuu.edu.mn/wp-content/uploads/2023/10/Campus-B.jpg",
      },
  ];

  const otherSchools = [
    { id: 7, name: "Монгол Улсын Боловсролын Их Сургууль", thumbnail: "https://buteel.msue.edu.mn/design/index1_files/blur.jpg" },
    { id: 8, name: "Их Засаг их сургууль Чингис Хаан", thumbnail: "https://content.ikon.mn/news/2019/4/24/549b1a_TLG_6461_x974.jpg" },
    { id: 9, name: "Гурван Тамир Дээд Сургууль", thumbnail: "https://news.mn/wp-content/uploads/2022/07/290644947_2787038164773025_3621531619773459079_n.jpg" },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r shadow-sm p-4">
        <div className="flex flex-col items-center mb-6">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/46/USTM_logo.png"
            alt="School Logo"
            className="w-20 h-20 mb-3"
          />
          <h2 className="text-center text-blue-900 text-sm font-semibold">
            LMS Admin Panel
          </h2>
        </div>

        <nav className="space-y-2">
          <a
            href="#recommended"
            className="block px-3 py-2 rounded-md hover:bg-blue-100 text-gray-700 text-sm"
          >
            Санал Болгож Буй Их Сургуулиуд
          </a>
          <a
            href="/schools/create"
            className="block px-3 py-2 rounded-md hover:bg-blue-100 text-gray-700 text-sm"
          >
            Шинэ сургууль нэмэх
          </a>
        </nav>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Сургуулиуд</h1>
          <div className="flex items-center space-x-4">
            <span className="font-medium text-gray-800">Уннус Анус</span>
            <img
              src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </header>

        <section id="recommended" className="mb-10">
          <h2 className="text-xl font-bold mb-4">Санал Болгож Буй Их Сургуулиуд</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedSchools.map((school) => (
              <div
                key={school.id}
                onClick={() => navigate(`/schools/${school.id}`)}
                className="border border-gray-200 rounded-xl overflow-hidden p-4 bg-white shadow-sm hover:shadow-md transition cursor-pointer hover:bg-blue-50"
              >
                <img
                  src={school.thumbnail}
                  alt={school.name}
                  className="w-full h-52 object-cover mb-2"
                />
                <h3 className="text-lg font-semibold text-gray-800">{school.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {otherSchools.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4">Бусад Их Сургуулиуд</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherSchools.map((school) => (
                <div
                  key={school.id}
                  onClick={() => navigate(`/schools/${school.id}`)}
                  className="border border-gray-200 rounded-xl overflow-hidden p-4 bg-white shadow-sm hover:shadow-md transition cursor-pointer hover:bg-blue-50"
                >
                  <img
                    src={school.thumbnail}
                    alt={school.name}
                    className="w-full h-52 object-cover mb-2"
                  />
                  <h3 className="text-lg font-semibold text-gray-800">{school.name}</h3>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}