import { useParams } from "react-router-dom";
import { useState } from "react";

const CreateLessonPage = () => {
  const params = useParams();
  const courseId = params.course_id || params.courseId;
  const [fileName, setFileName] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setFileName(file.name);
  };

  return (
    <div className="flex min-h-screen bg-[#F6F9FB]">
      <aside className="w-64 bg-white shadow-md flex flex-col items-center py-8">
        <div className="w-20 h-20 rounded-full bg-gray-300 mb-3"></div>
        <h2 className="text-lg font-semibold">Teacher Name</h2>
        <p className="text-sm text-gray-500 mb-6">Instructor</p>

        <nav className="w-full">
          <ul className="flex flex-col items-center space-y-3">
            <li className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Dashboard
            </li>
            <li className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Courses
            </li>
            <li className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Lessons
            </li>
            <li className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Settings
            </li>
          </ul>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm p-4 flex justify-center items-center">
          <input
            type="text"
            placeholder="Хайх..."
            className="w-1/3 p-2 border rounded-lg bg-[#F7F9FC] focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </header>

        <div className="flex-1 p-6">
          <button
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4"
            onClick={() => window.history.back()}
          >
            <span className="text-xl">←</span>
            Буцах
          </button>

          <h1 className="text-2xl font-semibold mb-6">
            Хичээлийн сэдэв бүртгэх
          </h1>

          <div className="bg-white rounded-xl shadow p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Сэдэвийн гарчиг
              </label>
              <input
                type="text"
                className="w-full p-3 border rounded-lg bg-[#F7F9FC]"
                placeholder="Гарчиг оруулах"
              />
            </div>

            {/* Dates Row */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Эхлэх огноо
                </label>
                <input
                  type="datetime-local"
                  className="w-full p-3 border rounded-lg bg-[#F7F9FC]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Дуусах огноо
                </label>
                <input
                  type="datetime-local"
                  className="w-full p-3 border rounded-lg bg-[#F7F9FC]"
                />
              </div>
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-medium mb-2">Төрөл</label>
              <select className="w-full p-3 border rounded-lg bg-[#F7F9FC]">
                <option>Лекц</option>
                <option>Семинар</option>
                <option>Лаборатори</option>
              </select>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Хичээлийн агуулга
              </label>
              <textarea
                rows="6"
                className="w-full p-3 border rounded-lg bg-[#F7F9FC] resize-none"
                placeholder="Агуулга бичих..."
              ></textarea>
            </div>

            {/* FILE UPLOAD */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Файл нэмэх
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg bg-[#F7F9FC] p-6 text-center cursor-pointer hover:border-blue-400 transition">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <label htmlFor="file-upload" className="cursor-pointer text-gray-600">
                  {fileName ? (
                    <span className="font-medium text-blue-600">{fileName}</span>
                  ) : (
                    <>
                      <span className="block text-gray-500">
                        Файл оруулах эсвэл чирж оруулна уу
                      </span>
                      <span className="text-sm text-gray-400">
                        (PDF, DOCX, PPTX гэх мэт)
                      </span>
                    </>
                  )}
                </label>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              <button className="px-5 py-2 rounded-lg border text-gray-600 hover:bg-gray-100">
                Цуцлах
              </button>
              <button className="px-6 py-2 rounded-lg bg-[#3A7AFE] text-white hover:bg-blue-600">
                Хадгалах
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateLessonPage;
