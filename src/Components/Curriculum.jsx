import React from "react";
import { LuNotebookText } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

const Curriculum = () => {
  const navigate = useNavigate();

  const openPreview = () => {
    window.open("https://youtu.be/m2m5Xx5T4No?si=aJhFEsASyHrxiOLV", "_blank");
  };

  const lessons = [
    "Brush up on Java concepts",
    "A Quick Introduction to Excel’s Pivot Tables",
    "Amazon RDS Hands On",
    "Associative Arrays",
    "PHP fundamental",
  ];

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-100 via-white to-teal-50 p-6">

      <div className="w-full max-w-2xl bg-white/90 backdrop-blur rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white p-5">
          <h3 className="text-xl font-bold">Course Curriculum</h3>
        </div>

        {/* Lessons */}
        <ul className="divide-y">

          {lessons.map((lesson, index) => (
            <li
              key={index}
            //   onClick={() => navigate(`/course/:courseSlug}`)}
              className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition group cursor-pointer"
            >

              <div className="flex items-center gap-3">
                <div className="p-2 bg-teal-100 text-teal-600 rounded-lg group-hover:scale-110 transition">
                  <LuNotebookText />
                </div>

                <span className="text-gray-700 font-medium group-hover:text-teal-600 transition">
                  {lesson}
                </span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openPreview();
                }}
                className="text-sm font-semibold bg-red-100 text-red-600 px-4 py-1 rounded-full hover:bg-red-200 transition"
              >
                Preview
              </button>

            </li>
          ))}

        </ul>

      </div>

    </div>
  );
};

export default Curriculum;