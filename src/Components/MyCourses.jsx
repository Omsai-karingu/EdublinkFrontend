import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { isLoggedIn } from "../utils/cart";
import { loadMyEnrollmentSummary } from "../utils/enrollment";
import { buildMediaUrl } from "../utils/media";


const MyCourses = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }

    let mounted = true;

    const fetchMyCourses = async () => {
      setLoading(true);
      setError("");

      try {
        const userId = localStorage.getItem("userId");
        const { enrollments, courseIds } = await loadMyEnrollmentSummary(userId);

        if (!mounted) {
          return;
        }

        if (!courseIds.length) {
          setCourses([]);
          return;
        }

        const enrollmentByCourseId = new Map(
          enrollments.map((entry) => [Number(entry.courseId), entry]),
        );

        const results = await Promise.allSettled(
          courseIds.map((courseId) =>
            api.get(`/api/getCourseById/${courseId}`, { skipAuth: true }),
          ),
        );

        if (!mounted) {
          return;
        }

        const resolved = results
          .filter((result) => result.status === "fulfilled")
          .map((result) => result.value.data)
          .filter(Boolean)
          .map((course) => {
            const enrollment = enrollmentByCourseId.get(Number(course.id));
            return {
              ...course,
              enrollmentStatus: enrollment?.status || "ACTIVE",
            };
          });

        setCourses(resolved);
      } catch (loadError) {
        if (!mounted) {
          return;
        }

        setError(
          typeof loadError === "string"
            ? loadError
            : loadError?.message || "Failed to load enrolled courses",
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchMyCourses();

    const onEnrollmentUpdated = () => {
      fetchMyCourses();
    };

    window.addEventListener("enrollments-updated", onEnrollmentUpdated);

    return () => {
      mounted = false;
      window.removeEventListener("enrollments-updated", onEnrollmentUpdated);
    };
  }, [navigate]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-14">
        <h1 className="text-3xl font-bold mb-6">My Courses</h1>
        <p className="text-gray-600">Loading your courses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-14">
        <h1 className="text-3xl font-bold mb-6">My Courses</h1>
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!courses.length) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-14">
        <h1 className="text-3xl font-bold mb-4">My Courses</h1>
        <div className="border rounded-xl p-8 bg-white">
          <p className="text-gray-700">
            You have not purchased any course yet. Once you buy a course, it will
            appear here automatically.
          </p>
          <Link
            to="/courses"
            className="inline-block mt-5 px-5 py-2 rounded-md bg-[#1AB69D] text-white hover:bg-[#159a86] transition"
          >
            Browse Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold">My Courses</h1>
        <span className="text-sm bg-[#e8f8f5] text-[#1AB69D] px-3 py-1 rounded-full font-semibold">
          {courses.length} Purchased
        </span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="border rounded-xl overflow-hidden bg-white">
            <img
              src={buildMediaUrl(course.imagePath || course.imagepath || course.image_path)}
              alt={course.title}
              className="w-full h-44 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold line-clamp-2">{course.title}</h2>
              <p className="text-sm text-gray-600 mt-1">
                Status:{" "}
                <span className="font-semibold text-[#1AB69D]">
                  {String(course.enrollmentStatus || "ACTIVE").toUpperCase()}
                </span>
              </p>
              <Link
                // to={`/course/${toSlug(course.title)}`}
                to={`/curiculum`}
                className="inline-block mt-4 px-4 py-2 rounded-md bg-[#1AB69D] text-white hover:bg-[#159a86] transition"
              >
                Open Course
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>


    
  );
};

export default MyCourses;
