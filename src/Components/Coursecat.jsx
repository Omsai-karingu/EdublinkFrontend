import React, { useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookOpen,
  faHeart,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchCoursesByCategoryId } from "../store/slices/courseSlice";
import { fetchAllCategories } from "../store/slices/categorySlice";
import { addCourseToCart, isLoggedIn } from "../utils/cart";
import { buildMediaUrl } from "../utils/media";
import { isNumericSlug, normalizeSlugParam, toSlug } from "../utils/slug";

const Coursecat = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { categorySlug } = useParams();

  const courses = useSelector((state) => state.courses.categoryCourses);
  const categoryName = useSelector((state) => state.courses.categoryName);
  const loading = useSelector((state) => state.courses.categoryCoursesLoading);
  const categoryCoursesError = useSelector(
    (state) => state.courses.categoryCoursesError,
  );

  const categories = useSelector((state) => state.categories.list);
  const categoriesLoading = useSelector((state) => state.categories.loading);

  const normalizedCategorySlug = normalizeSlugParam(categorySlug);
  const numericCategoryId = isNumericSlug(normalizedCategorySlug)
    ? Number(normalizedCategorySlug)
    : null;

  const matchedCategory = useMemo(
    () =>
      categories.find((category) => {
        const label = category.name || category.catname || "";
        return toSlug(label) === normalizedCategorySlug;
      }),
    [categories, normalizedCategorySlug],
  );

  const resolvedCategoryId = matchedCategory?.id ?? numericCategoryId;
  const slugLookupFailed =
    Boolean(normalizedCategorySlug) &&
    !categoriesLoading &&
    categories.length > 0 &&
    !resolvedCategoryId;

  useEffect(() => {
    if (!categories.length) {
      dispatch(fetchAllCategories());
    }
  }, [categories.length, dispatch]);

  useEffect(() => {
    if (!resolvedCategoryId) {
      return;
    }

    dispatch(fetchCoursesByCategoryId(resolvedCategoryId));
  }, [dispatch, resolvedCategoryId]);

  const handleAddToCart = (event, course) => {
    event.stopPropagation();

    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }

    addCourseToCart(course);
    navigate("/addtocart");
  };

  if (slugLookupFailed) {
    return <p className="text-center mt-20">Category not found.</p>;
  }

  return (
    <>
      {!loading && courses.length > 0 ? (
        <>
          <div className="relative w-full bg-[#F5F9FA]">
            <div className="relative z-10 max-w-7xl mx-auto px-4 py-32 text-center">
              <h1 className="text-4xl md:text-5xl font-bold">
                Category:{" "}
                {matchedCategory?.name || categoryName || courses[0]?.catname}
              </h1>

              <div className="mt-4 text-gray-600 text-sm">
                <span>Home</span> <span className="mx-2">{"->"}</span>
                <span>Course</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mx-3 sm:mx-8 mt-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="group relative w-[300px] bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
                onClick={() => navigate(`/course/${toSlug(course.title)}`)}
              >
                <div className="relative">
                  {/* <img
                    src={
                      course.imagepath
                        ? `http://localhost:8080${course.imagepath.startsWith("/") ? "" : "/"}${course.imagepath}`
                        : undefined
                    }
                    alt={course.title}
                    className="w-full h-[200px] object-cover"
                  /> */}
                  <img
                    src={buildMediaUrl(
                      course.imagePath || course.imagepath || course.image_path,
                    )}
                    alt={course.title}
                    className="w-full h-[200px] object-cover"
                  />
                </div>

                <div className="p-5">
                  <span className="inline-block bg-[#E6F7F4] text-[#1AB69D] text-sm px-3 py-1 rounded-md">
                    {course.level}
                  </span>

                  <h6 className="mt-3 text-lg font-semibold">{course.title}</h6>

                  <div className="text-[#E53935] text-lg font-semibold mt-2">
                    Rs {course.price}
                  </div>

                  <div className="flex justify-between mt-4 text-sm text-gray-500">
                    <div>{course.lessons} Lessons</div>
                    <div>{course.students} Students</div>
                  </div>
                </div>

                <div
                  className="
                    absolute
                    inset-0
                    bg-[#1AB69D]
                    text-white
                    p-6
                    flex
                    flex-col
                    justify-between
                    z-20
                    opacity-0
                    translate-y-full
                    group-hover:opacity-100
                    group-hover:translate-y-0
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

                    <h4 className="text-lg font-bold line-clamp-2">
                      {course.title}
                    </h4>

                    <p className="text-xl font-bold mt-3">Rs {course.price}</p>

                    <p className="text-sm mt-3 text-white/90 line-clamp-3">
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
                      onClick={(event) => {
                        event.stopPropagation();
                        navigate(`/course/${toSlug(course.title)}`);
                      }}
                      className="mt-5 w-full bg-[#EE4A62] hover:bg-[#d93c52] py-3 rounded-lg font-semibold"
                    >
                      Enroll Now {"->"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : loading ? (
        <p className="text-center mt-20">Loading...</p>
      ) : categoryCoursesError ? (
        <p className="text-center mt-20">{categoryCoursesError}</p>
      ) : (
        <p className="text-center mt-20">No courses found in this category.</p>
      )}
    </>
  );
};

export default Coursecat;
