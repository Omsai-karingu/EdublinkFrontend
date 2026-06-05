import React, {useEffect } from "react";
import CurvedUnderline from "./CurvedUnderline";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllInstructors } from "../store/slices/instructorSlice";
import { buildMediaUrl } from "../utils/media";
import { toSlug } from "../utils/slug";
const Instructor = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const instructor = useSelector((state) => state.instructors.list);
  const listStatus = useSelector((state) => state.instructors.listStatus);
  const listLoading = useSelector((state) => state.instructors.listLoading);
  const listError = useSelector((state) => state.instructors.listError);

    useEffect(()=>{
      if (listStatus === "idle") {
        dispatch(fetchAllInstructors());
      }
    },[dispatch, listStatus])

  return (
    <>
    <div className="relative w-full bg-[#F8FAFA] overflow-hidden">

      {/* BIG CIRCLES (LEFT & RIGHT) */}
      <div className="absolute -top-40 -left-40 w-[420px] h-[420px] rounded-full border border-gray-200"></div>
      <div className="absolute -top-40 -right-40 w-[420px] h-[420px] rounded-full border border-gray-200"></div>

      {/* DOTTED PATTERN – LEFT */}
      <div className="absolute left-24 top-32 grid grid-cols-6 gap-2">
        {Array.from({ length: 36 }).map((_, i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 bg-[#1AB69D] rounded-full opacity-70"
          />
        ))}
      </div>

      {/* WAVES – RIGHT */}
      <div className="absolute right-32 top-36 text-[#1AB69D]">
        <svg width="56" height="40" viewBox="0 0 56 40" fill="none">
          <path
            d="M0 6C9 6 9 0 18 0C27 0 27 6 36 6C45 6 45 0 54 0"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M0 20C9 20 9 14 18 14C27 14 27 20 36 20C45 20 45 14 54 14"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M0 34C9 34 9 28 18 28C27 28 27 34 36 34C45 34 45 28 54 28"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
      </div>

      {/* CENTER CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-32 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A1A]">
          Instructors
        </h1>

        <div className="mt-4 text-gray-600 text-sm">
          <span className="hover:text-[#1AB69D] cursor-pointer">
            Home
          </span>
          <span className="mx-2">›</span>
          <span className="text-[#1A1A1A] font-medium">
            Instructors
          </span>
        </div>
      </div>
    </div>


    
      <div className="max-w-7xl mx-auto px-4 py-24 ">
      {/* SECTION HEADER */}
      <div className="text-center mb-16 ">
        <span className="uppercase tracking-widest text-gray-400 text-sm">
          Instructors
        </span>

        <h2 className="text-3xl md:text-4xl font-bold mt-3">
          Course Instructors
        </h2>

        {/* green curved underline */}
        {/* <div className="flex justify-center mt-3">
          <span className="w-16 h-[3px] bg-[#1AB69D] rounded-full"></span>
        </div> */}
        <div className="flex justify-center mt-2">
        <CurvedUnderline/>
        </div>
      </div>

      {/* INSTRUCTORS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {listLoading ? <p className="col-span-full text-center">Loading instructors...</p> : null}
        {!listLoading && listError ? (
          <p className="col-span-full text-center text-red-500">{listError}</p>
        ) : null}
        {instructor.map((item) => {
          const instructorId = item.id ?? item._id;

          return (
        
          <div
            key={instructorId ?? item.name}
            className="bg-white rounded-2xl shadow-sm cursor-pointer text-center"
            onClick={() => {
              if (instructorId !== undefined && instructorId !== null) {
                navigate(`/instructor/${toSlug(item.name)}`);
              }
            }}
          >
            {/* IMAGE */}
            <div className="flex justify-center ">
              <img
                src={buildMediaUrl(item.profileImage)}
                alt={item.name}
                className="w-full h-[350px] rounded-xl"
              />
            </div>

            {/* NAME */}
            <h4 className="mt-6 text-lg font-semibold">
              {item.name}
            </h4>

            {/* ROLE */}
            <span className="text-sm text-gray-400 block mt-1">
              {item.role || item.bio}
            </span>

            {/* DESCRIPTION */}
            <p className="text-gray-500 text-sm mt-4 leading-relaxed">
            Consectetur adipisicing elit, sed do eius mod tempor incididunt
            </p>
          </div>
        )})}
      </div>
    </div>
    </>
  );
};

export default Instructor;
