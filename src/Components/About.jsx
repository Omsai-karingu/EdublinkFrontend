import React from 'react'
import { FaCheck } from "react-icons/fa";
import CurvedUnderline from './CurvedUnderline';
import { FaGraduationCap, FaKey, FaChalkboardTeacher } from "react-icons/fa";
import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaClipboardCheck,
  FaThumbsUp,
  FaUserTie,
} from "react-icons/fa";
import { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchAllInstructors } from "../store/slices/instructorSlice";
import { buildMediaUrl } from "../utils/media";
import Instructor from './Instructor';
const About = () => {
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

    const stats = [
  {
    id: 1,
    value: "29.3K",
    label: "Student Enrolled",
    icon: <FaUserGraduate />,
    bg: "bg-[#E9FBF6]",
    color: "text-[#1AB69D]",
  },
  {
    id: 2,
    value: "32.4K",
    label: "Class Completed",
    icon: <FaClipboardCheck />,
    bg: "bg-[#FFF1F2]",
    color: "text-[#F14D5D]",
  },
  {
    id: 3,
    value: "100%",
    label: "Satisfaction Rate",
    icon: <FaThumbsUp />,
    bg: "bg-[#EEF2FF]",
    color: "text-[#4F6BFF]",
  },
  {
    id: 4,
    value: "354+",
    label: "Top Instructors",
    icon: <FaUserTie />,
    bg: "bg-[#FFF7ED]",
    color: "text-[#F59E0B]",
  },
];


    const features = [
  {
    id: 1,
    title: "High Quality Courses",
    desc: "Lorem ipsum dolor sit amet consectetur elit sed eiusmod ex tempor inc labore dolore magna.",
    icon: <FaGraduationCap />,
    bg: "bg-[#E9FBF6]",
    color: "text-[#1AB69D]"
  },
  {
    id: 2,
    title: "Life Time Access",
    desc: "Lorem ipsum dolor sit amet consectetur elit sed eiusmod ex tempor inc labore dolore magna.",
    icon: <FaKey />,
    bg: "bg-[#FFF1F2]",
    color: "text-[#F14D5D]"
  },
  {
    id: 3,
    title: "Expert Instructors",
    desc: "Lorem ipsum dolor sit amet consectetur elit sed eiusmod ex tempor inc labore dolore magna.",
    icon: <FaChalkboardTeacher />,
    bg: "bg-[#EEF2FF]",
    color: "text-[#4F6BFF]"
  }
];

    const logos = [
  {
    id: 1,
    src: "https://demo.edublink.co/wp-content/uploads/2023/05/brand-01.png",
    alt: "University"
  },
  {
    id: 2,
    src: "https://demo.edublink.co/wp-content/uploads/2023/05/brand-02.png",
    alt: "Creative Book"
  },
  {
    id: 3,
    src: "https://demo.edublink.co/wp-content/uploads/2023/05/brand-03.png",
    alt: "Owl Book"
  },
  {
    id: 4,
    src: "https://demo.edublink.co/wp-content/uploads/2023/05/brand-04.png",
    alt: "University State"
  },
  {
    id: 5,
    src: "https://demo.edublink.co/wp-content/uploads/2023/05/brand-05.png",
    alt: "University Badge"
  },
  {
    id: 6,
    src: "https://demo.edublink.co/wp-content/uploads/2023/05/brand-06.png",
    alt: "University Seal"
  }
];
  return (
        <>
       <div
      className="relative w-full h-[320px] sm:h-[380px] md:h-[450px] lg:h-[520px]
                 flex items-center justify-center bg-center bg-cover"
      style={{
        backgroundImage:
          "url('/public/logo21 (7).webp')",
      }}
    >
      <div className="absolute inset-0 bg-black/55"></div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1
          className="
            text-white
            text-2xl
            sm:text-3xl
            md:text-4xl
            lg:text-5xl
            font-bold
            leading-tight
          "
        >
          A Large Range of Course
          <br className="hidden sm:block" />
          Learning Paths
        </h1>

        <div className="mt-4 text-sm text-white/80">
          <span className="hover:text-white cursor-pointer">Home</span>
          <span className="mx-2">›</span>
          <span className="text-white font-medium">About Us 1</span>
        </div>
      </div>
    </div>


    {/* <div>
        <h5 className='text-[#808080]'>ABOUT US</h5>
        <h3 className='text-4xl font-extrabold'>We Providing The <span className='block text-[#EE4A62]'>Best Quality</span>  Online Courses.</h3>
    </div> */}


        <div className="max-w-7xl mx-auto sm:mx-0 px-4 sm:px-2 md:px-4 lg:px-4 py-20">

      {/* GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div className='ml-6'>
          <span className="uppercase tracking-widest text-gray-400 text-sm">
            About Us
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold leading-tight">
            We Providing The{" "}
            <span className="text-[#F14D5D]">Best Quality</span>{" "}
            Online Courses.
          </h2>

          {/* GREEN CURVED LINE */}
          <div className="mt-2">
            <CurvedUnderline />
          </div>

          <p className="mt-6 text-gray-500 leading-relaxed max-w-xl">
            Lorem ipsum dolor sit amet consectetur adipisicing elit sed eiusmod
            tempor incididunt labore dolore magna aliqua enim ad minim.
          </p>

          {/* CHECK LIST */}
          <ul className="mt-6 space-y-4">
            <li className="flex items-center gap-3">
              <FaCheck className="text-[#F5A623]" />
              <span className="font-medium">Flexible Classes</span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheck className="text-[#F5A623]" />
              <span className="font-medium">Offline Classe Mode</span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheck className="text-[#F5A623]" />
              <span className="font-medium">Educator Support</span>
            </li>
          </ul>
        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="relative flex justify-center ">

          {/* MAIN IMAGE – ALWAYS VISIBLE */}
          <img
            src="https://demo.edublink.co/wp-content/uploads/2023/07/about-11.webp"
            alt="Students"
            className="w-full max-w-[520px] rounded-2xl z-10"
          />

          {/* FLOATING IMAGE – TABLET & DESKTOP */}
          <img
            src="https://demo.edublink.co/wp-content/uploads/2023/07/about-12.webp"
            alt="Student"
            className="
              hidden
              sm:block          
              absolute
              top-[-35px]
              right-[-40px]
              w-[220px]
              rounded-2xl
              shadow-lg
              z-20
            "
          />
        </div>

      </div>
    </div>


    <div className="max-w-7xl mx-auto px-4 py-20">
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-y-10">

    {logos.map((logo, index) => (
      <div
        key={logo.id}
        className="
          flex
          items-center
          justify-center
          relative
          before:hidden
          md:before:block
          before:absolute
          before:right-0
          before:top-1/2
          before:-translate-y-1/2
          before:h-12
          before:w-px
          before:bg-gray-200
          last:before:hidden
        "
      >
        <img
          src={logo.src}
          alt={logo.alt}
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


    <div className="relative bg-[#F9F6F2] py-28 overflow-hidden">

      {/* LEFT DOTS */}
      <div className="hidden md:block absolute left-16 top-20 grid grid-cols-6 gap-2">
        {Array.from({ length: 36 }).map((_, i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 bg-[#1AB69D] rounded-full opacity-70"
          />
        ))}
      </div>

      {/* RIGHT DOTS */}
      <div className="hidden md:block absolute right-20 top-24 grid grid-cols-6 gap-2">
        {Array.from({ length: 36 }).map((_, i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 bg-[#F14D5D] rounded-full opacity-70"
          />
        ))}
      </div>

      {/* HEADER */}
      <div className="text-center max-w-3xl mx-auto px-4">
        <span className="uppercase tracking-widest text-gray-400 text-sm">
          Why Choose EduBlink
        </span>

        <h2 className="mt-3 text-3xl sm:text-4xl font-bold leading-tight">
          The Best{" "}
          <span className="text-[#F14D5D]">Beneficial</span>{" "}
          Side <br className="hidden sm:block" />
          of EduBlink
        </h2>

        <div className="flex justify-center mt-3">
          <CurvedUnderline />
        </div>
      </div>

      {/* CARDS */}
      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {features.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-10 text-center shadow-sm"
            >
              {/* ICON */}
              <div
                className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center ${item.bg}`}
              >
                <span className={`text-3xl ${item.color}`}>
                  {item.icon}
                </span>
              </div>

              {/* TITLE */}
              <h4 className="mt-6 text-lg font-semibold">
                {item.title}
              </h4>

              {/* DESC */}
              <p className="mt-4 text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </div>


          {/* Testimonials */}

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

    <div className="relative bg-white py-28 overflow-hidden">

      {/* DOTTED BACKGROUND */}
      <div className="absolute inset-0 flex justify-center items-center">
        <div className="grid grid-cols-20 gap-2 opacity-30">
          {Array.from({ length: 400 }).map((_, i) => (
            <span
              key={i}
              className="w-1 h-1 bg-gray-300 rounded-full"
            />
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {stats.map((item) => (
            <div
              key={item.id}
              className="
                bg-white
                rounded-2xl
                shadow-lg
                p-10
                text-center
              "
            >
              {/* ICON */}
              <div
                className={`
                  mx-auto
                  w-20
                  h-20
                  rounded-full
                  flex
                  items-center
                  justify-center
                  ${item.bg}
                `}
              >
                <span className={`text-3xl ${item.color}`}>
                  {item.icon}
                </span>
              </div>

              {/* VALUE */}
              <h3 className="mt-6 text-4xl font-bold text-[#1A1A1A]">
                {item.value}
              </h3>

              {/* LABEL */}
              <p className="mt-2 text-sm uppercase tracking-widest text-gray-500">
                {item.label}
              </p>
            </div>
          ))}

        </div>
      </div>
    </div>

{/*    Instructor Section      */}

<div className="max-w-7xl mx-auto px-4 py-24">

      {/* SECTION HEADER */}
      <div className="text-center mb-16">
        <span className="uppercase tracking-widest text-gray-400 text-sm">
          Instructors
        </span>

        <h2 className="text-3xl md:text-4xl font-bold mt-3">
          Course Instructors
        </h2>

        {/* green curved underline */}
        <div className="flex justify-center mt-3">
          <span className="w-16 h-[3px] bg-[#1AB69D] rounded-full"></span>
        </div>
      </div>

      {/* INSTRUCTORS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {listLoading ? <p className="col-span-full text-center">Loading instructors...</p> : null}
        {!listLoading && listError ? (
          <p className="col-span-full text-center text-red-500">{listError}</p>
        ) : null}
        {instructor.map((item) => (
        
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-sm  text-center"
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
              {item.bio}
            </span>

            {/* DESCRIPTION */}
            <p className="text-gray-500 text-sm mt-4 leading-relaxed">
            Consectetur adipisicing elit, sed do eius mod tempor incididunt
            </p>
          </div>
        ))}
      </div>
    </div>

        </>
  )
}

export default About
