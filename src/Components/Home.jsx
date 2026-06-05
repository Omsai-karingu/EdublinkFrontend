import React, { useEffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa";
import { FaLaptopFile } from "react-icons/fa6";
import { GrCertificate } from "react-icons/gr";
import { GrGroup } from "react-icons/gr";
import { FcBusinessman } from "react-icons/fc";
import { FaRegFileCode } from "react-icons/fa";
import { IoFitness } from "react-icons/io5";
import { RiComputerLine } from "react-icons/ri";
import { SiGooglemarketingplatform } from "react-icons/si";
import { FaHandshake } from "react-icons/fa";
import { MdComputer } from "react-icons/md";
import { IoMdPhotos } from "react-icons/io";
import { MdDesignServices } from "react-icons/md";
import { useState } from "react";
import { GiStarfighter } from "react-icons/gi";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaCalendarDays, FaComment } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { fetchAllCourses } from "../store/slices/courseSlice";
import { fetchAllCategories } from "../store/slices/categorySlice";
import {
  faFacebookF,
  faTwitter,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import {
  faClock,
  faUsers,
  faBookOpen,
  faHeart,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { faShareNodes } from "@fortawesome/free-solid-svg-icons";
import { FaCheck } from "react-icons/fa";
import CurvedUnderline from "./CurvedUnderline";
import CountUp from "react-countup";
import { addCourseToCart, isLoggedIn } from "../utils/cart";
import { toSlug } from "../utils/slug";
import { buildMediaUrl } from "../utils/media";
import Cart from "./Cart";
import { addItem } from "../utils/addtocart";


const Home = () => {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const container = parallaxRef.current;

    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();

      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const layers = container.querySelectorAll(".parallax");

      layers.forEach((layer, index) => {
        const speed = (index + 1) * 0.02;

        layer.style.transform = `
        translate(${x * speed}px, ${y * speed}px)
      `;
      });
    };

    const reset = () => {
      const layers = container.querySelectorAll(".parallax");

      layers.forEach((layer) => {
        layer.style.transform = "translate(0,0)";
      });
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", reset);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", reset);
    };
  }, []);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const course = useSelector((state) => state.courses.list);
  const category = useSelector((state) => state.categories.list);

  const logos = [
    "https://demo.edublink.co/wp-content/uploads/2023/05/brand-01.png",
    "https://demo.edublink.co/wp-content/uploads/2023/05/brand-02.png",
    "https://demo.edublink.co/wp-content/uploads/2023/05/brand-03.png",
    "https://demo.edublink.co/wp-content/uploads/2023/05/brand-04.png",
    "https://demo.edublink.co/wp-content/uploads/2023/05/brand-05.png",
    "https://demo.edublink.co/wp-content/uploads/2023/05/brand-06.png",
    "https://demo.edublink.co/wp-content/uploads/2023/05/brand-07.png",
    "https://demo.edublink.co/wp-content/uploads/2023/05/brand-08.png",
  ];

  const [showAll, setShowAll] = useState(false);
  const visibleCourses = showAll ? course : course.slice(0, 4);

  useEffect(() => {
    if (!course.length) {
      dispatch(fetchAllCourses());
    }

    if (!category.length) {
      dispatch(fetchAllCategories());
    }
  }, [category.length, course.length, dispatch]);

  const getCategoryIcon = (index) => {
    switch (index % 9) {
      case 0:
        return FcBusinessman;
      case 1:
        return MdDesignServices;
      case 2:
        return FaRegFileCode;
      case 3:
        return IoFitness;
      case 4:
        return RiComputerLine;
      case 5:
        return SiGooglemarketingplatform;
      case 6:
        return FaHandshake;
      case 7:
        return MdComputer;
      default:
        return IoMdPhotos;
    }
  };

  const getCategoryColors = (index) => {
    switch (index % 9) {
      case 0:
        return { bg: "#caddd9", hover: "#1ab69d" };
      case 1:
        return { bg: "#f0e3dc", hover: "#ff5454" };
      case 2:
        return { bg: "#caddd9", hover: "#00ff0d" };
      case 3:
        return { bg: "#caddd9", hover: "#f5f825" };
      case 4:
        return { bg: "#caddd9", hover: "#c96dff" };
      case 5:
        return { bg: "#f0deef", hover: "#ff33f5" };
      case 6:
        return { bg: "#d2def8", hover: "#4680ff" };
      case 7:
        return { bg: "#f7eed8", hover: "#ffca44" };
      default:
        return { bg: "#d0f2f8", hover: "#33e0ff" };
    }
  };

  // const handleAddToCart = (event, course) => {
  //   event.preventDefault();
  //   event.stopPropagation();

  //   if (!isLoggedIn()) {
  //     navigate("/login");
  //     return;
  //   }

  //   addCourseToCart(course);
  //   navigate("/addtocart");
  // };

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

  return (
    <>
      <div ref={parallaxRef} className="relative overflow-hidden bg-[#F5F9FA]">
        {/* ================= BACKGROUND SHAPES ================= */}

        <img
          src="https://demo.edublink.co/wp-content/uploads/2023/05/shape-16.png"
          className="absolute top-32 left-12 animate-floatY opacity-70 parallax"
          alt=""
        />

        <img
          src="https://demo.edublink.co/wp-content/uploads/2023/05/shape-15.png"
          className="absolute bottom-24 right-16 animate-floatX opacity-70 parallax"
          alt=""
        />

        <img
          src="https://demo.edublink.co/wp-content/uploads/2023/05/h-1-shape-01.png"
          className="absolute top-28 right-1/4 animate-floatXY opacity-80 parallax"
          alt=""
        />

        <img
          src="https://demo.edublink.co/wp-content/uploads/2023/05/shape-13.png"
          className="absolute bottom-20 right-32 animate-floatY opacity-80 parallax"
          alt=""
        />

        {/* ================= MAIN CONTENT ================= */}

        <div
          className="
        relative z-10
        flex flex-col lg:flex-row
        px-6 md:px-12 lg:px-16
        py-20
      "
        >
          {/* LEFT SIDE */}
          <div className="w-full lg:w-[600px] pt-10 lg:pt-20 pr-0 lg:pr-20">
            <h1 className="text-3xl sm:text-5xl font-extrabold">
              Get <span className="text-[#EE4A62] mx-2">2500+</span>
            </h1>

            <h1 className="text-3xl sm:text-5xl font-extrabold">
              Best Online Courses
            </h1>

            <h1 className="text-3xl sm:text-5xl font-extrabold">
              From EduBlink
            </h1>

            <p className="mt-6 text-[#181818] max-w-md">
              Excepteur sint occaecat cupidatat non proident sunt in culpa qui
              officia deserunt mollit.
            </p>

            <button
              className="
            text-white mt-7 bg-[#1AB69D]
            px-6 py-3 rounded-lg
            flex items-center gap-2
            hover:scale-105 transition
          "
            >
              Find Course <FaArrowRight />
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative">
            <img
              src="/logo21 (6).webp"
              width={600}
              height={600}
              className="relative z-20"
              alt=""
            />

            {/* Floating Instructor Card */}
            <div
              className="
            hidden md:flex
            items-center gap-4
            bg-white shadow-md rounded-xl
            px-5 py-4 w-fit
            absolute bottom-16 -left-10
            animate-floatY
            z-30
          "
            >
              <div>
                <p className="text-sm font-semibold">Instructor</p>
                <img src="/logo22 (6).png" alt="" />
              </div>

              <div className="ml-2">
                <p className="text-[#EE4A62] font-bold text-lg">200+</p>
                <p className="text-sm text-gray-600">Instructors</p>
              </div>
            </div>

            {/* Rotating Circle */}
            <div
              className="
            absolute top-20 right-12
            hidden md:block
            animate-spinSlow
          "
            >
              <img src="/Circle.png" alt="" />
            </div>
          </div>
        </div>
      </div>
      {/* Herosec2 */}
      <div className="bg-[#31B978] text-white grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 ">
        <div className="flex p-10 border-r-1">
          <span
            className="w-[80px] h-[80px] text-5xl bg-[#53ffaccb] flex items-center justify-center "
            style={{ borderRadius: "50%" }}
          >
            <FaLaptopFile />
          </span>
          <div className="flex flex-col">
            <span>3020</span>
            <p>Online Courses</p>
          </div>
        </div>
        <div className="flex p-10 border-r-1">
          <span
            className="w-[80px] h-[80px] text-5xl bg-[#53ffaccb] flex items-center justify-center "
            style={{ borderRadius: "50%" }}
          >
            <GrCertificate />
          </span>
          <div className="flex flex-col">
            <span>3020</span>
            <p>Top Instructors</p>
          </div>
        </div>
        <div className="flex p-10 border-r-1">
          <span
            className="w-[80px] h-[80px] text-5xl bg-[#53ffaccb] flex items-center justify-center "
            style={{ borderRadius: "50%" }}
          >
            <GrGroup />
          </span>
          <div className="flex flex-col">
            <span>3020</span>
            <p>6,000 Membership</p>
          </div>
        </div>
        <div className="flex p-10 ">
          <span
            className="w-[80px] h-[80px] text-5xl bg-[#53ffaccb] flex items-center justify-center "
            style={{ borderRadius: "50%" }}
          >
            <FaLaptopFile />
          </span>
          <div className="flex flex-col">
            <span>3020</span>
            <p>Online Certifications</p>
          </div>
        </div>
      </div>
      {/* {section3} */}
      <div className="text-center mt-10 mb-10">
        <h1 className="font-extrabold text-3xl">Top Categories</h1>
        <p className="text-[#808080]">
          Consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore
          et dolore
        </p>
      </div>

      <div className="flex flex-wrap gap-5 justify-center px-5 sm:px-8 md:px-8 lg:px-6 mb-7 sm:mb-10 md:mb-25 lg:mb:25">
        {category.map((a, index) => {
          const Icon = getCategoryIcon(index);
          const colors = getCategoryColors(index);

          return (
            <Link
              key={a.id ?? `${a.name}-${index}`} // ✅ KEY HERE
              to={`/category/${toSlug(a.name || a.catname)}`}
            >
              <div
                style={{ backgroundColor: colors.bg }}
                className="flex items-center gap-4
          w-[90%] sm:w-[280px] md:w-[260px] lg:w-[390px]
          px-6 py-5
          rounded-xl
          transition-all duration-300 ease-in-out
          hover:-translate-y-1 mb-8"
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = colors.hover)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = colors.bg)
                }
              >
                <span className="text-4xl">
                  <Icon />
                </span>

                <p className="text-lg font-semibold">
                  {a.name || a.title || a.catname}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Section 4 */}
      <section className="w-full py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* ================= LEFT IMAGE AREA ================= */}
            <div className="relative flex justify-center">
              {/* Background Shape */}
              <img
                src="https://demo.edublink.co/wp-content/uploads/2023/05/shape-16.png"
                className="absolute top-0 left-0 w-32 opacity-60"
                alt=""
              />

              {/* Dotted Shape */}
              <img
                src="https://demo.edublink.co/wp-content/uploads/2023/06/shape-36-1.png"
                className="absolute bottom-0 right-0 w-24 opacity-60"
                alt=""
              />

              {/* Main Image */}
              <img
                src="/public/logo22 (1).webp"
                alt="Main"
                className="relative z-10 rounded-2xl w-full max-w-md shadow-lg"
              />

              {/* Video Card */}
              <div className="absolute top-6 right-0 bg-white shadow-xl rounded-xl p-3 w-56 z-20">
                <div className="relative">
                  <img
                    src="https://demo.edublink.co/wp-content/uploads/2023/06/Image-2.png"
                    className="rounded-lg"
                    alt=""
                  />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white text-red-500 w-12 h-12 flex items-center justify-center rounded-full cursor-pointer">
                      ▶
                    </div>
                  </div>
                </div>
              </div>

              {/* Award Card */}
              <div className="absolute bottom-1 right-0 bg-white shadow-xl rounded-xl px-5 py-4 flex items-center gap-3 z-20">
                <GiStarfighter className="text-3xl text-[#1AB69D]" />

                <div>
                  <h4 className="text-[#1AB69D] font-bold text-2xl">29+</h4>
                  <p className="text-sm text-gray-600">Wonderful Awards</p>
                </div>
              </div>
            </div>

            {/* ================= RIGHT CONTENT ================= */}
            <div className="space-y-5">
              <p className="text-gray-500 uppercase tracking-wider">About Us</p>

              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
                Learn & Grow Your Skills From{" "}
                <span className="text-[#EE4A62] relative">
                  Anywhere
                  {/* Underline Effect */}
                  <span className="absolute left-0 -bottom-1 w-full h-1 bg-[#1AB69D] rounded"></span>
                </span>
              </h2>

              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet consectetur adipiscing elit sed
                eiusmod tempor incididunt labore dolore magna aliqua enim minim
                veniam quis nostrud exercitation ullamco laboris.
              </p>

              {/* Features */}
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <FaCheck className="text-[#F5A623]" />
                  <span className="font-medium">Expert Trainers</span>
                </li>

                <li className="flex items-center gap-3">
                  <FaCheck className="text-[#F5A623]" />
                  <span className="font-medium">Online Remote Learning</span>
                </li>

                <li className="flex items-center gap-3">
                  <FaCheck className="text-[#F5A623]" />
                  <span className="font-medium">Lifetime Access</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 */}
      <div className="bg-[#F0F4F5] w-auto flex flex-col items-center justify-center  pt-20">
        <span className="text-[#808080] ">POPULAR COURSES</span>
        <h3 className="font-bold text-3xl ">Pick A Course To Get Started</h3>
        <CurvedUnderline className="" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mx-3 sm:mx-8">
        {visibleCourses.map((a) => (
          // <Link key={a.id} to={`/course/${toSlug(a.title)}`}>
          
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
              {/* IMAGE */}

              <div className="relative overflow-hidden">
                <img
                  src={buildMediaUrl(
                    a.imagePath || a.imagepath || a.image_path,
                  )}
                  alt=""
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

              {/* NORMAL CONTENT */}
              <div className="p-5 transition-all duration-300 group-hover:opacity-0 pointer-events-none">
                <span className="inline-block bg-[#E6F7F4] text-[#1AB69D] text-sm px-3 py-1 rounded-md">
                  Beginner
                </span>
          <Link key={a.id} to={`/course/${toSlug(a.title)}`}>
                <h6 className="mt-3 text-lg font-semibold leading-snug">
                  {a.title}
                </h6>
                </Link>

                <div className="text-[#E53935] text-lg font-semibold mt-2">
                  Rs {a.price}
                </div>
              </div>

              {/* HOVER OVERLAY */}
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

                  <p className="text-xl font-bold mt-3">Rs {a.price}</p>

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
                    Enroll Now →
                  </button>
                </div>
              </div>
            </div>
          // </Link>
        ))}
      </div>

      {/* BUTTON */}
      <div className="flex justify-center mt-8">
        <button
          onClick={() => navigate("/courses")}
          className="px-8 py-3 bg-[#1AB69D] text-white rounded-xl hover:bg-[#159a86]"
        >
          Browse All Courses
        </button>
      </div>

      <section className="relative w-full py-32 bg-[#F5F9FA] overflow-hidden">
        {/* Background Shapes */}

        <img
          src="https://demo.edublink.co/wp-content/uploads/2023/05/shape-13.png"
          className="absolute top-20 left-20 w-40 opacity-70 hidden md:block"
          alt=""
        />

        <img
          src="https://demo.edublink.co/wp-content/uploads/2023/05/shape-16.png"
          className="absolute top-10 left-1/3 w-32 opacity-80 hidden lg:block"
          alt=""
        />

        <img
          src="https://demo.edublink.co/wp-content/uploads/2023/05/shape-04.png"
          className="absolute bottom-16 right-16 w-44 opacity-90 hidden md:block"
          alt=""
        />

        {/* Main Card */}

        <div className="relative z-10 max-w-4xl mx-auto bg-white rounded-2xl shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {/* Item 1 */}
            <div className="flex flex-col items-center justify-center py-10 px-6 border-b sm:border-r border-gray-200">
              <h2 className="text-4xl font-extrabold text-[#1AB69D]">
                <CountUp start={0} end={45.2} decimals={1} duration={2.5} />K
              </h2>

              <p className="mt-2 text-sm tracking-widest text-gray-600 uppercase">
                Student Enrolled
              </p>
            </div>

            {/* Item 2 */}
            <div className="flex flex-col items-center justify-center py-10 px-6 border-b border-gray-200">
              <h2 className="text-4xl font-extrabold text-[#F14D5D]">
                <CountUp start={0} end={32.4} decimals={1} duration={2.5} />K
              </h2>

              <p className="mt-2 text-sm tracking-widest text-gray-600 uppercase">
                Class Completed
              </p>
            </div>

            {/* Item 3 */}
            <div className="flex flex-col items-center justify-center py-10 px-6 sm:border-r border-gray-200">
              <h2 className="text-4xl font-extrabold text-[#F59E0B]">
                <CountUp start={0} end={354} duration={2.5} />+
              </h2>

              <p className="mt-2 text-sm tracking-widest text-gray-600 uppercase">
                Top Instructors
              </p>
            </div>

            {/* Item 4 */}
            <div className="flex flex-col items-center justify-center py-10 px-6">
              <h2 className="text-4xl font-extrabold text-[#7C3AED]">
                <CountUp start={0} end={99.9} decimals={1} duration={2.5} />%
              </h2>

              <p className="mt-2 text-sm tracking-widest text-gray-600 uppercase">
                Satisfaction Rate
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* <div className="flex flex-col sm:flex-col md:flex-row lg:flex-row p-2">
        <div className="w-[409px] h-[569px] ml-0 sm:ml-[55px] md:ml-[55px] lg:ml-[55px]">
          <span className="text-[#808080] ">TESTIMONIALS</span>
          <h3 className="text-[34px] w-[290px] sm:text-4xl md:text-4xl lg:text-4xl ">
            What Our Students Have To Say
          </h3>
          <p className="text-[#808080] mt-[15px]">
            Lorem ipsum dolor sit amet consectur adipiscing 
            elit sed eiusmod
            tempor incididunt labore dolore magna aliquaenim minim ve.
          </p>
          <button
            className="w-[171px] h-[60px] text-[white] bg-[#1AB69D]"
            style={{ padding: "0px 40px", borderRadius: "12px" }}
          >
            View All
          </button>
        </div> */}

      <div className="w-full overflow-hidden px-4">
        {/* OUTER WRAPPER */}
        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* LEFT CONTENT */}
          <div className="w-full lg:w-[409px] mx-2 sm:mx-4 md:mx-12 lg:mx-12">
            <span className="text-[#808080]">TESTIMONIALS</span>

            <h3 className="text-[26px] sm:text-3xl lg:text-4xl">
              What Our Students Have To Say
            </h3>

            <p className="text-[#808080] mt-4">
              Lorem ipsum dolor sit amet consectetur adipiscing elit sed eiusmod
              tempor incididunt labore dolore magna aliqua enim minim ve.
            </p>

            <button className="mt-4 px-10 py-4 text-white bg-[#1AB69D] rounded-xl">
              View All
            </button>
          </div>

          {/* CARDS WRAPPER */}
          <div className="w-full flex flex-col md:flex-row gap-6 ml-0 sm:ml-2 md:ml-6 lg:ml-6">
            {/* CARD 1 */}
            <motion.div
              initial={{ x: 120, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full md:w-1/2 lg:w-[307px] h-[400px] bg-white rounded-2xl shadow-lg p-8 relative"
            >
              <div className="absolute top-6 right-6 grid grid-cols-4 gap-2 opacity-40">
                {Array.from({ length: 16 }).map((_, i) => (
                  <span key={i} className="w-1 h-1 bg-[#1AB69D] rounded-full" />
                ))}
              </div>

              <div className="relative w-16 h-16">
                <img
                  src="https://demo.edublink.co/wp-content/uploads/2023/06/testimonial-02.png"
                  className="rounded-full"
                />
                <span className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#1AB69D] text-white text-xs flex items-center justify-center rounded-full">
                  99
                </span>
              </div>

              <p className="text-gray-500 mt-6">
                Lorem ipsum dolor amet consec tur elit adicing sed do usmod zx
                tempor.
              </p>

              <div className="text-yellow-400 mt-6">★★★★★</div>

              <h4 className="font-bold mt-3">Robert Lane</h4>
              <span className="text-gray-400 text-sm">Developer</span>
            </motion.div>

            {/* CARD 2 */}
            <motion.div
              initial={{ x: 120, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full md:w-1/2 lg:w-[307px] h-[400px] bg-white rounded-2xl shadow-lg p-8 relative"
            >
              <div className="absolute top-6 right-6 grid grid-cols-4 gap-2 opacity-40">
                {Array.from({ length: 16 }).map((_, i) => (
                  <span key={i} className="w-1 h-1 bg-[#1AB69D] rounded-full" />
                ))}
              </div>

              <div className="relative w-16 h-16">
                <img
                  src="https://demo.edublink.co/wp-content/uploads/2023/06/testimonial-03.png"
                  className="rounded-full"
                />
                <span className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#1AB69D] text-white text-xs flex items-center justify-center rounded-full">
                  99
                </span>
              </div>

              <p className="text-gray-500 mt-6">
                Lorem ipsum dolor amet consec tur elit adicing sed do usmod zx
                tempor.
              </p>

              <div className="text-yellow-400 mt-6">★★★★★</div>

              <h4 className="font-bold mt-3">Bob Limones</h4>
              <span className="text-gray-400 text-sm">Student</span>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mb-20 mt-20">
        <div
          className="
      w-full
      min-h-[168px]
      bg-[#1AB69D]
      text-white
      rounded-2xl
      flex flex-col
      lg:flex-row
      items-center
      justify-center
      gap-6
      lg:gap-12
      px-6
      py-8
      mb-5
      mt-5
    "
        >
          {/* Left */}
          <div className="text-center lg:text-right">
            <h5 className="text-sm opacity-80">Get In Touch:</h5>
            <a href="mailto:info@edublink" className="text-xl font-bold">
              info@edublink
            </a>
          </div>

          {/* OR circle */}
          <div className="w-12 h-12 rounded-full bg-white text-[#1AB69D] flex items-center justify-center font-bold">
            or
          </div>

          {/* Right */}
          <div className="text-center lg:text-left">
            <h5 className="text-sm opacity-80">Call Us Via:</h5>
            <a href="tel:+011235641231" className="text-xl font-bold">
              +01 123 5641 231
            </a>
          </div>
        </div>
      </div>

      {/* Instructor Section */}
      <div className=" w-auto flex flex-col items-center justify-center  pt-20">
        <span className="text-[#808080] ">INSTRUCTORS</span>
        <h3 className="font-bold text-3xl ">Course Instructors</h3>
        <CurvedUnderline className="mb-5" />
      </div>
      <div
        className="w-full max-w-7xl mx-auto
                grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
                gap-6 place-items-center mb-20"
      >
        {/* <div className="text-center">
    
    <img
      src="https://demo.edublink.co/wp-content/uploads/2023/06/team-01.webp"
      className="rounded-2xl mx-auto"
      alt=""
    />
    <a href="#" className="block mt-4 font-semibold">
      Jane Seymour
    </a>
    <span className="block text-gray-500 mt-1.5 text-sm">
      UI DESIGNER
    </span>
  </div> */}

        <div className="text-center group">
          {/* IMAGE + OVERLAY */}
          <div className="relative rounded-2xl overflow-hidden">
            {/* Image */}
            <img
              src="https://demo.edublink.co/wp-content/uploads/2023/06/team-01.webp"
              className="rounded-2xl mx-auto transition duration-300 group-hover:scale-105"
              alt=""
            />

            {/* Overlay */}
            <div
              className="
      absolute 
      inset-0
      bg-[#1AB69D]/50
      flex items-center justify-center
      opacity-0
      group-hover:opacity-100
      transition duration-300
    "
            >
              <div
                className="
        absolute
        top-6
        right-6
        flex flex-col gap-4
        translate-y-6
        group-hover:translate-y-0
        transition duration-300
      "
              >
                <a className="w-10 h-10  bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition ">
                  <FontAwesomeIcon icon={faShareNodes} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faFacebookF} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faTwitter} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faLinkedinIn} />
                </a>
              </div>
            </div>
          </div>

          {/* NAME & ROLE */}
          <a href="#" className="block mt-4 font-semibold">
            Jane Seymour
          </a>
          <span className="block text-gray-500 mt-1.5 text-sm">
            UI DESIGNER
          </span>
        </div>

        <div className="text-center group">
          {/* IMAGE + OVERLAY */}
          <div className="relative rounded-2xl overflow-hidden">
            {/* Image */}
            <img
              src="https://demo.edublink.co/wp-content/uploads/2023/06/team-02.webp"
              className="rounded-2xl mx-auto transition duration-300 group-hover:scale-105"
              alt=""
            />

            {/* Overlay */}
            <div
              className="
      absolute 
      inset-0
      bg-[#1AB69D]/50
      flex items-center justify-center
      opacity-0
      group-hover:opacity-100
      transition duration-300
    "
            >
              <div
                className="
        absolute
        top-6
        right-6
        flex flex-col gap-4
        translate-y-6
        group-hover:translate-y-0
        transition duration-300
      "
              >
                <a className="w-10 h-10  bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition ">
                  <FontAwesomeIcon icon={faShareNodes} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faFacebookF} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faTwitter} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faLinkedinIn} />
                </a>
              </div>
            </div>
          </div>

          {/* NAME & ROLE */}
          <a href="#" className="block mt-4 font-semibold">
            Edward Norton
          </a>
          <span className="block text-gray-500 mt-1.5 text-sm">
            Web Developer
          </span>
        </div>

        <div className="text-center group">
          {/* IMAGE + OVERLAY */}
          <div className="relative rounded-2xl overflow-hidden">
            {/* Image */}
            <img
              src="https://demo.edublink.co/wp-content/uploads/2023/06/team-03.webp"
              className="rounded-2xl mx-auto transition duration-300 group-hover:scale-105"
              alt=""
            />

            {/* Overlay */}
            <div
              className="
      absolute 
      inset-0
      bg-[#1AB69D]/50
      flex items-center justify-center
      opacity-0
      group-hover:opacity-100
      transition duration-300
    "
            >
              <div
                className="
        absolute
        top-6
        right-6
        flex flex-col gap-4
        translate-y-6
        group-hover:translate-y-0
        transition duration-300
      "
              >
                <a className="w-10 h-10  bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition ">
                  <FontAwesomeIcon icon={faShareNodes} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faFacebookF} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faTwitter} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faLinkedinIn} />
                </a>
              </div>
            </div>
          </div>

          {/* NAME & ROLE */}
          <a href="#" className="block mt-4 font-semibold">
            Penelope Cruz
          </a>
          <span className="block text-gray-500 mt-1.5 text-sm">
            Digital Marketing
          </span>
        </div>

        <div className="text-center group">
          {/* IMAGE + OVERLAY */}
          <div className="relative rounded-2xl overflow-hidden">
            {/* Image */}
            <img
              src="https://demo.edublink.co/wp-content/uploads/2023/06/team-04.webp"
              className="rounded-2xl mx-auto transition duration-300 group-hover:scale-105"
              alt=""
            />

            {/* Overlay */}
            <div
              className="
      absolute 
      inset-0
      bg-[#1AB69D]/50
      flex items-center justify-center
      opacity-0
      group-hover:opacity-100
      transition duration-300
    "
            >
              <div
                className="
        absolute
        top-6
        right-6
        flex flex-col gap-4
        translate-y-6
        group-hover:translate-y-0
        transition duration-300
      "
              >
                <a
                  href="/Home"
                  className="w-10 h-10  bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition "
                >
                  <FontAwesomeIcon icon={faShareNodes} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faFacebookF} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faTwitter} />
                </a>
                <a className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#1AB69D] hover:text-white transition">
                  <FontAwesomeIcon icon={faLinkedinIn} />
                </a>
              </div>
            </div>
          </div>

          {/* NAME & ROLE */}
          <a href="#" className="block mt-4 font-semibold">
            John Travolta
          </a>
          <span className="block text-gray-500 mt-1.5 text-sm">
            WordPress Expert
          </span>
        </div>
      </div>

      {/* Certificate Section */}

      <div className="text-center bg-[#eeeaea] pt-20 pb-20 ">
        <h2 className="text-4xl font-extrabold">
          Get Your Quality Skills{" "}
          <span className="text-[#EE4A62] text-4xl">Certificate</span>
          <span className="block">Through EduBlink</span>
        </h2>
        <button className="mt-10 w-[213px] h-[60px] bg-[#1AB69D] text-[white] rounded-[5px]">
          Get Started Now
        </button>
      </div>

      {/* Partners */}

      <div className="max-w-7xl mx-auto px-4 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* LEFT CONTENT */}
          <div>
            <span className="uppercase tracking-widest text-gray-400 text-sm">
              Our Partners
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold leading-tight">
              Learn with Our <br /> Partners
            </h2>

            <div className="mt-3">
              <CurvedUnderline />
            </div>

            <p className="mt-6 text-gray-500 max-w-md leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit sed
              eiusmod tempor incididunt.
            </p>
          </div>

          {/* RIGHT LOGO GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border border-gray-200">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="
                flex items-center justify-center
                h-32
                border-gray-200
                border-r border-b
                last:border-r-0
                [&:nth-child(4n)]:border-r-0
                [&:nth-last-child(-n+4)]:border-b-0
              "
              >
                <img
                  src={logo}
                  alt="Partner"
                  className="
                  h-20
                  object-contain
                  
                  transition
                  duration-300
                "
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Articles */}
      <div className="bg-[#F0F4F5] w-auto flex flex-col items-center justify-center  pt-20">
        <span className="text-[#808080] ">LATEST ARTICLES</span>
        <h3 className="font-bold text-3xl ">Get News with EduBlink</h3>
        <CurvedUnderline className="mb-5" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 items-center justify-center  ml-10 mb-30">
        <div className="relative w-full max-w-[370px]">
          <img
            src="https://demo.edublink.co/wp-content/uploads/2023/11/course-79-750x750.jpg"
            alt=""
          />
          <div className="bg-[#FFFFFF] w-[90%] sm:w-[330px]  rounded-2xl p-5  absolute  left-1/2 -translate-x-1/2 top-[175px] shadow-lg">
            <h5>SCIENCE</h5>
            <h5>Crafting Effective Learning Guide Line</h5>

            <li className="flex items-center gap-3">
              <FaCalendarDays className="text-[#1AB69D]" />
              15 Nov, 2023
              <FaComment className="text-[#1AB69D]" /> Com 0
            </li>

            <p>aConsectetur adipisicing elit, sed do eiusmod tempor inc...</p>
          </div>
        </div>

        <div className="relative w-full max-w-[370px] rounded-2xl">
          <img
            src="https://demo.edublink.co/wp-content/uploads/2023/03/course-09-750x750.jpg"
            alt=""
          />
          <div className="bg-[#FFFFFF] w-[90%] sm:w-[330px]  rounded-2xl p-5  absolute  left-1/2 -translate-x-1/2 top-[175px] shadow-lg">
            <h5>SCIENCE</h5>
            <h5>Crafting Effective Learning Guide Line</h5>

            <li className="flex items-center gap-3">
              <FaCalendarDays className="text-[#1AB69D]" />
              15 Nov, 2023
              <FaComment className="text-[#1AB69D]" /> Com 0
            </li>

            <p>aConsectetur adipisicing elit, sed do eiusmod tempor inc...</p>
          </div>
        </div>

        <div className="relative w-full max-w-[370px]">
          <img
            src="https://demo.edublink.co/wp-content/uploads/2023/03/course-07-750x750.jpg"
            alt=""
          />
          <div className="bg-[#FFFFFF] w-[90%] sm:w-[330px]  rounded-2xl p-5  absolute  left-1/2 -translate-x-1/2 top-[175px] shadow-lg">
            <h5>SCIENCE</h5>
            <h5>Crafting Effective Learning Guide Line</h5>

            <li className="flex items-center gap-3">
              <FaCalendarDays className="text-[#1AB69D]" />
              15 Nov, 2023
              <FaComment className="text-[#1AB69D]" /> Com 0
            </li>

            <p>aConsectetur adipisicing elit, sed do eiusmod tempor inc...</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
