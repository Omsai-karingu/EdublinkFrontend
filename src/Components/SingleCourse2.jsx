import React, { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllCourses, fetchCourseById } from "../store/slices/courseSlice";
import { buildMediaUrl } from "../utils/media";
import { isNumericSlug, normalizeSlugParam, toSlug } from "../utils/slug";

const SingleCourse2 = () => {
  const { courseSlug } = useParams();
  const dispatch = useDispatch();

  const courses = useSelector((state) => state.courses.list);
  const listLoading = useSelector((state) => state.courses.listLoading);
  const apiCourse = useSelector((state) => state.courses.current);
  const loading = useSelector((state) => state.courses.currentLoading);
  const error = useSelector((state) => state.courses.currentError);

  const normalizedCourseSlug = normalizeSlugParam(courseSlug);
  const numericCourseId = isNumericSlug(normalizedCourseSlug)
    ? Number(normalizedCourseSlug)
    : null;

  const matchedCourse = useMemo(
    () =>
      courses.find(
        (course) => toSlug(course.title) === normalizedCourseSlug,
      ),
    [courses, normalizedCourseSlug],
  );

  const resolvedCourseId = matchedCourse?.id ?? numericCourseId;
  const slugLookupFailed =
    Boolean(normalizedCourseSlug) &&
    !listLoading &&
    courses.length > 0 &&
    !resolvedCourseId;

  useEffect(() => {
    if (!courses.length) {
      dispatch(fetchAllCourses({ page: 0, size: 200 }));
    }
  }, [courses.length, dispatch]);

  useEffect(() => {
    if (!resolvedCourseId) {
      return;
    }

    dispatch(fetchCourseById(resolvedCourseId));
  }, [dispatch, resolvedCourseId]);

  if ((loading || listLoading) && !apiCourse) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        {error}
      </div>
    );
  }

  if (slugLookupFailed || !apiCourse) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        Course Not Found
      </div>
    );
  }

  const course = {
    id: apiCourse.id,
    title: apiCourse.title,
    category: apiCourse.catname,
    image: apiCourse.imagePath || apiCourse.imagepath || apiCourse.image_path,
    level: apiCourse.level,
    duration: apiCourse.duration,
    price: apiCourse.price,
    lessons: apiCourse.lessons,
    students: apiCourse.students,
    rating: apiCourse.star,
    instructorName: apiCourse.instructor?.name,
    instructorBio: apiCourse.instructor?.bio,
    instructorImage: apiCourse.instructor?.profileImage,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
        <div className="flex items-center gap-4 text-gray-600">
          <p>By {course.instructorName}</p>
          <p>Rating: {course.rating}</p>
          <p className="bg-emerald-100 text-emerald-600 px-2 py-1 text-sm rounded">
            {course.level}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <img
            src={buildMediaUrl(course.image)}
            alt={course.title}
            className="rounded-lg shadow-lg w-[500px]"
          />

          <div>
            <h2 className="text-xl font-semibold mb-3">Course Description</h2>
            <p className="text-gray-600 leading-relaxed">
              This course is specially designed for beginners who want to start
              their yoga journey. Improve flexibility, strength, and inner peace
              with guided sessions.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">What you'll learn</h3>
            <ul className="space-y-2 text-gray-700">
              <li>Basic yoga postures</li>
              <li>Breathing techniques</li>
              <li>Meditation practices</li>
              <li>Improve body flexibility</li>
            </ul>
          </div>

          <div className=" p-5 rounded-lg shadow-sm flex gap-5 items-center">
            <img
              src={buildMediaUrl(course.instructorImage)}
              alt={course.instructorName}
              className="w-20 h-20 rounded-full object-cover"
            />

            <div>
              <h4 className="font-semibold text-lg">{course.instructorName}</h4>
              <p className="text-gray-600 text-sm">{course.instructorBio}</p>
            </div>
          </div>
        </div>

        <div>
          <div className="border rounded-lg p-6 shadow-md space-y-3">
            <h3 className="text-lg font-semibold">Course Includes</h3>

            <p>
              <b>Price:</b> Rs {course.price}
            </p>
            <p>
              <b>Category:</b> {course.category}
            </p>
            <p>
              <b>Duration:</b> {course.duration}
            </p>
            <p>
              <b>Lessons:</b> {course.lessons}
            </p>
            <p>
              <b>Students:</b> {course.students}
            </p>
            <p>
              <b>Certificate:</b> Yes
            </p>

            <Link to={`/courses/${toSlug(course.title)}`}>
              <button className="w-full bg-emerald-500 text-white py-2 rounded mt-4 hover:bg-emerald-600 transition">
                Buy Now
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleCourse2;
