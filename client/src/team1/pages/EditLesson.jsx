import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditLesson = () => {
  const navigate = useNavigate();
  const params = useParams();
  const courseId = params.course_id || params.courseId;
  const lessonId = params.lesson_id || params.lessonId;

  const [lesson, setLesson] = useState({
    name: "",
    syllabus: "",
    description: "",
    code: "",
    startDate: "",
    endDate: "",
  });

  useEffect(() => {
    setLesson({
      name: "Үйлдлийн систем",
      syllabus: "Силлабус файл нэмэх",
      description:
        "Энэ хичээлээр програм хангамжийн суурь ойлголт, хөгжүүлэлтийн үе шат, алгоритм болон өгөгдлийн бүтэц, програмчлалын үндсэн зарчмуудыг судална.",
      code: "F.CMS303",
      startDate: "2025-09-14",
      endDate: "2025-12-14",
    });
  }, [lessonId]);

  const handleChange = (e) => {
    setLesson({ ...lesson, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated lesson:", lesson);
    navigate(`/team1/courses/${courseId}/lessons/${lessonId}`);
  };

  return (
    <div className="flex min-h-screen bg-[#F6F9FB]">
      <aside className="w-64 bg-white shadow-md flex flex-col items-center py-8">
        <div className="w-20 h-20 rounded-full bg-gray-300 mb-3"></div>
        <h2 className="text-lg font-semibold">Үнүс Ануc</h2>
        <p className="text-sm text-gray-500">Шинжлэх ухааны багш</p>
        <p className="text-sm text-gray-400 mb-6">ШУТИС</p>

        <nav className="w-full">
          <ul className="flex flex-col items-center space-y-3">
            <li className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Нүүр хуудас
            </li>
            <li className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Хичээлүүд
            </li>
            <li className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Шалгалт
            </li>
            <li className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Гэрийн даалгавар
            </li>
            <li className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Ирц
            </li>
          </ul>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm p-4 flex justify-center items-center">
          <input
            type="text"
            placeholder="Хайх..."
            className="w-1/3 p-2 border rounded-lg bg-[#F7F9FC] focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </header>

        <div className="flex-1 p-10">
          <button
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4"
            onClick={() => navigate(-1)}
          >
            <span className="text-xl">←</span> Буцах
          </button>

          {/* Title */}
          <h1 className="text-2xl font-semibold mb-6 text-center">
            Хичээлийн тухай засах
          </h1>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl shadow p-10 space-y-6 max-w-5xl mx-auto"
          >
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Хичээлийн нэр
              </label>
              <input
                type="text"
                name="name"
                value={lesson.name}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg bg-[#F7F9FC]"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">Силла бус</label>
              <textarea
                name="description"
                value={lesson.description}
                onChange={handleChange}
                rows="5"
                className="w-full p-3 border rounded-lg bg-[#F7F9FC] resize-none"
              />
            </div>

            {/* File upload */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Силлабус файл нэмэх
              </label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  className="bg-[#D28C1C] text-white px-4 py-2 rounded-lg hover:bg-[#b87a18] transition"
                >
                  Файл нэмэх +
                </button>
                <input type="file" className="hidden" id="syllabusFile" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Хичээлийн код
                </label>
                <input
                  type="text"
                  name="code"
                  value={lesson.code}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg bg-[#F7F9FC]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Хичээл эхлэх хугацаа
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={lesson.startDate}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg bg-[#F7F9FC]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Хичээлийн дуусах хугацаа
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={lesson.endDate}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg bg-[#F7F9FC]"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4 pt-6">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
              >
                Цуцлах
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-lg bg-[#214082] text-white hover:bg-[#1b336d]"
              >
                Баталгаажуулах +
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default EditLesson;
