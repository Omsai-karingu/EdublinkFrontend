import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faUsers,
  faBookOpen,
  faMagnifyingGlass,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchAllCourses } from "../store/slices/courseSlice";
import { addCourseToCart, isLoggedIn } from "../utils/cart";
import { buildMediaUrl } from "../utils/media";
import { toSlug } from "../utils/slug";

const PAGE_SIZE = 8;

const AllCourses = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const searchRef = useRef(null);

  const [currentPage, setCurrentPage] = useState(1);

  /* ========== REDUX DATA ========== */

  const courses = useSelector((state) => state.courses.list);
  const totalPages = useSelector((state) => state.courses.totalPages);
  const listLoading = useSelector((state) => state.courses.listLoading);

  useEffect(() => {
    dispatch(
      fetchAllCourses({
        page: currentPage - 1,
        size: PAGE_SIZE,
      }),
    );
  }, [dispatch, currentPage]);

  const handleSearch = () => {
    setCurrentPage(1);

    dispatch(
      fetchAllCourses({
        page: 0,
        size: PAGE_SIZE,
      }),
    );
  };

  /* ========== ADD TO CART ========== */

  const handleAddToCart = (e, course) => {
    e.stopPropagation();
    e.preventDefault();
    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }

    addCourseToCart(course);
   alert("Course added to cart!");
  };

  /* ================= UI ================= */

  return (
    <>
      {/* HEADER */}
      <div className="relative w-full bg-[#F5F9FA]">
        <div className="max-w-7xl mx-auto px-4 py-32 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Archives: Courses</h1>
        </div>
      </div>

      {/* SEARCH */}
      <div className="max-w-7xl mx-auto px-4 mt-10 flex justify-end">
        <div className="relative w-full md:w-[360px]">
          <input
            ref={searchRef}
            type="text"
            placeholder="Search Courses..."
            className="w-full h-[56px] pl-5 pr-[70px] rounded-lg bg-[#F3F6F6]"
          />

          <button
            onClick={handleSearch}
            className="absolute top-1/2 right-2 -translate-y-1/2 w-[44px] h-[44px] bg-[#1AB69D] text-white rounded-md"
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
        </div>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mx-3 sm:mx-8 mt-8">
        {/* LOADING */}
        {listLoading && (
          <p className="col-span-full text-center py-20">Loading...</p>
        )}

        {/* EMPTY */}
        {!listLoading && !courses.length && (
          <p className="col-span-full text-center py-20 text-gray-500">
            No courses found
          </p>
        )}

        {/* COURSES */}
        {courses.map((a) => (
          <div
            key={a.id}
            onClick={() => navigate(`/course/${toSlug(a.title)}`)}
            className="group bg-white rounded-2xl shadow-lg cursor-pointer overflow-hidden hover:scale-105 transition"
          >
            {/* IMAGE */}
            {/* <img
              src={a.imagepath}
              alt={a.title}
              className="w-full h-[200px] object-cover"
            /> */}

            <img
              src={buildMediaUrl(a.imagePath || a.imagepath || a.image_path)}
              alt={a.title}
              className="w-full h-[200px] object-cover"
            />

            {/* CONTENT */}
            <div className="p-5">
              <h6 className="font-semibold text-lg">{a.title}</h6>

              <p className="text-red-500 font-bold mt-2">Rs{a.price}</p>

              <div className="flex justify-between mt-3 text-sm text-gray-500">
                <span>
                  <FontAwesomeIcon icon={faBookOpen} /> {a.lessons}
                </span>

                <span>
                  <FontAwesomeIcon icon={faUsers} /> {a.students}
                </span>
              </div>
            </div>

            {/* HOVER */}
        <div
  className="
  absolute inset-0
  bg-[#1AB69D]
  text-white
  p-6

  flex flex-col justify-between

  opacity-0
  translate-y-full
  pointer-events-none

  group-hover:opacity-100
  group-hover:translate-y-0
  group-hover:pointer-events-auto

  transition-transform transition-opacity
  duration-500 ease-out
"
>
  {/* TOP */}
  <div>
    <button
      type="button"
      onClick={(event) => handleAddToCart(event, a)}
      className="absolute top-4 right-4 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition"
      aria-label="Add course to cart"
    >
      <FontAwesomeIcon icon={faHeart} />
    </button>

    <span className="inline-block bg-white text-[#1AB69D] text-xs px-3 py-1 rounded-md mb-4">
      Beginner
    </span>

    <h4 className="text-lg font-bold leading-snug">{a.title}</h4>

    <div className="flex items-center gap-2 mt-2 text-sm">
      <span className="text-yellow-300">★★★★★</span>
      <span>(5.0 / 3 Ratings)</span>
    </div>

    <p className="text-xl font-bold mt-3">Rs{a.price}</p>

    <p className="text-sm text-white/90 mt-3 line-clamp-3">
      Lorem ipsum dolor sit amet consectetur adipiscing elit.
    </p>
  </div>

  {/* BOTTOM */}
  <div>
    <div className="flex justify-between text-sm mt-4 text-white/90">
      <span className="flex items-center gap-2">
        <FontAwesomeIcon icon={faBookOpen} />
        {a.lessons} Lessons
      </span>

      <span className="flex items-center gap-2">
        <FontAwesomeIcon icon={faUsers} />
        {a.students} Students
      </span>
    </div>

    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        navigate(`/course/${toSlug(a.title)}`);
      }}
      className="
      mt-5 w-full
      bg-[#EE4A62]
      hover:bg-[#d93c52]
      text-white
      py-3
      rounded-lg
      font-semibold
      flex items-center justify-center gap-2
    "
    >
      Enroll Now →
    </button>
  </div>
</div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-10 mb-8">
          {/* PREV */}
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Prev
          </button>

          {/* NUMBERS */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setCurrentPage(p)}
              className={`px-4 py-2 border rounded ${
                p === currentPage ? "bg-[#1AB69D] text-white" : ""
              }`}
            >
              {p}
            </button>
          ))}

          {/* NEXT */}
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </>
  );
};

export default AllCourses;
