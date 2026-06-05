import React from "react";
import { Outlet } from "react-router-dom";

import Appbar from "../Navbar/Appbar";
import Footer from "./Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const UserLayout = () => {
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-out-cubic",
  });
}, []);
  return (
    <>
     
      <Appbar />
      {/* User pages render here */}
      <Outlet />
      <Footer />
    </>
  );
};

export default UserLayout;
