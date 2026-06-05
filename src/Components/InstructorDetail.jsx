import React, { useEffect, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { IoShareSocial } from "react-icons/io5";
import { FaFacebookSquare, FaLinkedin, FaTwitter } from "react-icons/fa";
import { IoMdPerson } from "react-icons/io";
import { IoIosStar } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllInstructors,
  fetchgetInstructorCourseById,
} from "../store/slices/instructorSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookOpen, faHeart, faUsers } from "@fortawesome/free-solid-svg-icons";
import { addCourseToCart, isLoggedIn } from "../utils/cart";
import { buildMediaUrl } from "../utils/media";
import { isNumericSlug, normalizeSlugParam, toSlug } from "../utils/slug";

const InstructorDetail = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { instructorSlug } = useParams();

  const instructorList = useSelector((state) => state.instructors.list);
  const listLoading = useSelector((state) => state.instructors.listLoading);
  const instructor = useSelector((state) => state.instructors.current);
  const loading = useSelector((state) => state.instructors.currentLoading);
  const error = useSelector((state) => state.instructors.currentError);

  const normalizedInstructorSlug = normalizeSlugParam(instructorSlug);
  const numericInstructorId = isNumericSlug(normalizedInstructorSlug)
    ? Number(normalizedInstructorSlug)
    : null;

  const matchedInstructor = useMemo(
    () =>
      instructorList.find(
        (item) => toSlug(item.name) === normalizedInstructorSlug,
      ),
    [instructorList, normalizedInstructorSlug],
  );

  const resolvedInstructorId =
    matchedInstructor?.id ?? matchedInstructor?._id ?? numericInstructorId;
  const slugLookupFailed =
    Boolean(normalizedInstructorSlug) &&
    !listLoading &&
    instructorList.length > 0 &&
    !resolvedInstructorId;

  const instructorProfile = useMemo(() => {
    if (!instructor || typeof instructor !== "object" || Array.isArray(instructor)) {
      return matchedInstructor || null;
    }

    if (matchedInstructor) {
      return { ...matchedInstructor, ...instructor };
    }

    return instructor;
  }, [instructor, matchedInstructor]);

  const courses = useMemo(() => {
    if (Array.isArray(instructor)) {
      return instructor;
    }

    if (!instructor || typeof instructor !== "object") {
      return [];
    }

    const possibleCourseLists = [
      instructor.courses,
      instructor.course,
      instructor.courseList,
      instructor.courseDTOList,
      instructor.courseDtoList,
      instructor.instructorCourses,
    ];

    for (const list of possibleCourseLists) {
      if (Array.isArray(list)) {
        return list;
      }

      if (Array.isArray(list?.content)) {
        return list.content;
      }

      if (Array.isArray(list?.data)) {
        return list.data;
      }
    }

    return [];
  }, [instructor]);

  useEffect(() => {
    if (!instructorList.length) {
      dispatch(fetchAllInstructors());
    }
  }, [dispatch, instructorList.length]);

  useEffect(() => {
    if (!resolvedInstructorId) {
      return;
    }

    dispatch(fetchgetInstructorCourseById(resolvedInstructorId));
  }, [dispatch, resolvedInstructorId]);

  const handleAddToCart = (event, course) => {
    event.preventDefault();
    event.stopPropagation();

    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }

    addCourseToCart(course);
    navigate("/addtocart");
  };

  if ((loading || listLoading) && !instructorProfile) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  if (error) {
    return <p className="text-center mt-20">{error}</p>;
  }

  if (slugLookupFailed || !instructorProfile) {
    return <p className="text-center mt-20">Instructor not found.</p>;
  }

  return (
    <>
      <div className="relative w-full bg-[#F8FAFA] overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[420px] h-[420px] rounded-full border border-gray-200" />
        <div className="absolute -top-40 -right-40 w-[420px] h-[420px] rounded-full border border-gray-200" />

        <div className="absolute left-24 top-32 grid grid-cols-6 gap-2">
          {Array.from({ length: 36 }).map((_, index) => (
            <span
              key={index}
              className="w-1.5 h-1.5 bg-[#1AB69D] rounded-full opacity-70"
            />
          ))}
        </div>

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

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-32 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A1A]">
            Instructors
          </h1>

          <div className="mt-4 text-gray-600 text-sm">
            <span className="hover:text-[#1AB69D] cursor-pointer">Home</span>
            <span className="mx-2">{">"}</span>
            <span className="text-[#1A1A1A] font-medium">Instructors</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-16 mb-20">
        <div className="flex flex-col items-center w-full lg:w-1/3">
          <img
            src={buildMediaUrl(instructorProfile.profileImage)}
            alt={instructorProfile.name}
            className="w-[260px] h-[260px] rounded-full object-cover"
          />

          <ul className="flex gap-4 mt-6">
            <li className="w-10 h-10 flex items-center justify-center border rounded-full cursor-pointer hover:bg-[#1AB69D] hover:text-white transition">
              <IoShareSocial />
            </li>
            <li className="w-10 h-10 flex items-center justify-center border rounded-full cursor-pointer hover:bg-[#1AB69D] hover:text-white transition">
              <FaFacebookSquare />
            </li>
            <li className="w-10 h-10 flex items-center justify-center border rounded-full cursor-pointer hover:bg-[#1AB69D] hover:text-white transition">
              <FaTwitter />
            </li>
            <li className="w-10 h-10 flex items-center justify-center border rounded-full cursor-pointer hover:bg-[#1AB69D] hover:text-white transition">
              <FaLinkedin />
            </li>
          </ul>
        </div>

        <div className="w-full lg:w-2/3 text-center lg:text-left">
          <p className="uppercase text-[#1AB69D] text-sm font-semibold">
            Instructor
          </p>

          <h1 className="text-3xl font-bold mt-2">{instructorProfile.name}</h1>

          <p className="text-gray-500 mt-1">
            {instructorProfile.role || instructorProfile.bio}
          </p>

          <div className="flex justify-center lg:justify-start items-center gap-2 mt-3">
            <IoMdPerson />
            <span>20 Students</span>
            <span>|</span>
            <div className="flex text-yellow-400">
              <IoIosStar />
              <IoIosStar />
              <IoIosStar />
              <IoIosStar />
              <IoIosStar />
            </div>
            <span className="text-gray-500 text-sm">(720 Ratings)</span>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-3">About Me</h3>
            <p className="text-gray-600 leading-relaxed">
              {instructorProfile.about ||
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-3">Contact Me</h3>
            <ul className="space-y-2 text-gray-600">
              <li>
                <strong>Address:</strong>{" "}
                {instructorProfile.address || "North Helenaville, FV77 8WS"}
              </li>
              <li>
                <strong>Email:</strong>{" "}
                {instructorProfile.email || "info@edublink.com"}
              </li>
              <li>
                <strong>Phone:</strong> {instructorProfile.phone || "+011235641"}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <h1 className="font-extrabold ml-10 mb-10">My Popular Courses</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mx-3 sm:mx-8">
        {!courses.length ? (
          <p className="col-span-full text-center text-gray-500">
            No courses available for this instructor.
          </p>
        ) : null}

        {courses.map((course) => (
          <Link
            key={course.id ?? course._id ?? course.courseId ?? course.title}
            to={`/course/${toSlug(course.title)}`}
          >
            <div
              className="
                group
                relative
                w-[300px]
                bg-white
                rounded-2xl
                shadow-lg
                overflow-hidden
                transition-all
                duration-300
                hover:-translate-y-2
                hover:shadow-2xl
              "
            >
              <div className="relative overflow-hidden">
                <img
                  src={buildMediaUrl(
                    course.imagePath || course.imagepath || course.image_path,
                  )}
                  alt={course.title}
                  className="
                    w-full
                    h-[200px]
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-110
                  "
                />
              </div>

              <div className="p-5 transition-all duration-300 group-hover:opacity-0 pointer-events-none">
                <span className="inline-block bg-[#E6F7F4] text-[#1AB69D] text-sm px-3 py-1 rounded-md">
                  Beginner
                </span>

                <h6 className="mt-3 text-lg font-semibold leading-snug">
                  {course.title}
                </h6>

                <div className="text-[#E53935] text-lg font-semibold mt-2">
                  ${course.price}
                </div>
              </div>

              <div
                className="
                  absolute
                  top-0
                  left-0
                  w-full
                  h-full
                  bg-[#1AB69D]
                  text-white
                  p-6
                  flex
                  flex-col
                  justify-between
                  z-20
                  opacity-0
                  translate-y-full
                  transform
                  pointer-events-none
                  group-hover:opacity-100
                  group-hover:translate-y-0
                  group-hover:pointer-events-auto
                  transition-all
                  duration-500
                  ease-out
                "
              >
                <div>
                  <button
                    type="button"
                    onClick={(event) => handleAddToCart(event, course)}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition"
                    aria-label="Add course to cart"
                  >
                    <FontAwesomeIcon icon={faHeart} />
                  </button>

                  <span className="inline-block bg-white text-[#1AB69D] text-xs px-3 py-1 rounded-md mb-4">
                    Beginner
                  </span>

                  <h4 className="text-lg font-bold leading-snug">{course.title}</h4>

                  <div className="flex items-center gap-2 mt-2 text-sm">
                    <span className="text-yellow-300">*****</span>
                    <span>(5.0 / 3 Ratings)</span>
                  </div>

                  <p className="text-xl font-bold mt-3">${course.price}</p>

                  <p className="text-sm text-white/90 mt-3 line-clamp-3">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between text-sm mt-4 text-white/90">
                    <span className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faBookOpen} />
                      {course.lessons} Lessons
                    </span>

                    <span className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faUsers} />
                      {course.students} Students
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      navigate(`/course/${toSlug(course.title)}`);
                    }}
                    className="
                      mt-5
                      w-full
                      bg-[#EE4A62]
                      hover:bg-[#d93c52]
                      text-white
                      py-3
                      rounded-lg
                      font-semibold
                      flex
                      items-center
                      justify-center
                      gap-2
                    "
                  >
                    Enroll Now {"->"}
                  </button>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
};

export default InstructorDetail;
