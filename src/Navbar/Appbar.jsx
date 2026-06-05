import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { CiSearch } from "react-icons/ci";
import { MdOutlineShoppingCart } from "react-icons/md";
import { HiBars3, HiSquares2X2, HiXMark } from "react-icons/hi2";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllCategories } from "../store/slices/categorySlice";
import { logoutUser } from "../store/slices/authSlice";
import { getCartItems } from "../utils/cart";
import { toSlug } from "../utils/slug";

const Appbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const category = useSelector((state) => state.categories.list);
  const [cartCount, setCartCount] = useState(getCartItems().length);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!category.length) {
      dispatch(fetchAllCategories());
    }
  }, [category.length, dispatch]);

  useEffect(() => {
    const syncCartCount = () => setCartCount(getCartItems().length);

    window.addEventListener("cart-updated", syncCartCount);
    window.addEventListener("storage", syncCartCount);

    return () => {
      window.removeEventListener("cart-updated", syncCartCount);
      window.removeEventListener("storage", syncCartCount);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const categoryLinks = category.map((cat) => ({
    id: cat.id,
    name: cat.name || cat.catname || "Category",
    href: `/category/${toSlug(cat.name || cat.catname)}`,
  }));

  const handleLogout = () => {
    dispatch(logoutUser());
    setMobileOpen(false);
    navigate("/login", { replace: true });
  };

  return (
    <nav className="sticky top-0 bg-white shadow-sm z-[9999]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20 gap-4">
          <div className="flex items-center gap-6">
            <Link to="/home" className="flex items-center gap-2">
              <img
                src="https://i.ibb.co/QvPjWSn1/nav-logo.png"
                alt="EduBlink"
                className="h-10"
              />
            </Link>

            <div className="hidden md:block">
              <Menu as="div" className="relative">
                <MenuButton className="flex items-center gap-2 font-medium hover:text-[#1AB69D]">
                  <HiSquares2X2 className="text-xl" />
                  Category
                </MenuButton>

                <MenuItems className="absolute left-0 mt-3 w-56 bg-white shadow-lg rounded-md border z-50 max-h-72 overflow-y-auto">
                  {categoryLinks.map((cat) => (
                    <MenuItem key={cat.id} as={Link} to={cat.href}>
                      {({ active }) => (
                        <button
                          className={`block w-full text-left px-4 py-2 text-sm ${
                            active ? "bg-gray-100 text-[#1AB69D]" : "text-gray-700"
                          }`}
                        >
                          {cat.name}
                        </button>
                      )}
                    </MenuItem>
                  ))}
                </MenuItems>
              </Menu>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8 font-medium">
            <Menu as="div" className="relative">
              <MenuButton className="hover:text-[#1AB69D]">Pages</MenuButton>

              <MenuItems className="absolute mt-3 w-44 bg-white shadow-lg rounded-md border">
                {["instructor"].map((p) => (
                  <MenuItem key={p}>
                    {({ active }) => (
                      <Link
                        to={`/${p}`}
                        className={`block px-4 py-2 text-sm ${active ? "bg-gray-100" : ""}`}
                      >
                        {p}
                      </Link>
                    )}
                  </MenuItem>
                ))}
              </MenuItems>
            </Menu>

            <Menu as="div" className="relative">
              <MenuButton className="hover:text-[#1AB69D]">Courses</MenuButton>

              <MenuItems className="absolute mt-3 w-44 bg-white shadow-lg rounded-md border">
                <MenuItem>
                  {({ active }) => (
                    <Link
                      to="/courses"
                      className={`block px-4 py-2 text-sm ${active ? "bg-gray-100" : ""}`}
                    >
                      All Courses
                    </Link>
                  )}
                </MenuItem>
              </MenuItems>
            </Menu>

            <Link to="/my-courses" className="hover:text-[#1AB69D]">
              My Courses
            </Link>

            <Link to="/about" className="hover:text-[#1AB69D]">
              About us
            </Link>

            <Link to="/contact" className="hover:text-[#1AB69D]">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <CiSearch className="hidden sm:block text-2xl cursor-pointer hover:text-[#1AB69D]" />

            <Link to="/addtocart" className="relative cursor-pointer">
              <MdOutlineShoppingCart className="text-2xl hover:text-[#1AB69D]" />
              <span className="absolute -top-2 -right-2 bg-[#1AB69D] text-white text-xs px-1 rounded-full">
                {cartCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="hidden md:inline-block bg-[#1AB69D] text-white px-5 py-2 rounded-md hover:bg-[#159a84]"
            >
              Logout
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden items-center justify-center w-10 h-10 rounded-md border border-gray-300 text-gray-700 hover:text-[#1AB69D] hover:border-[#1AB69D] transition"
              aria-label="Toggle mobile navigation"
            >
              {mobileOpen ? <HiXMark className="text-xl" /> : <HiBars3 className="text-xl" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <div className="grid gap-2">
              <Link to="/home" className="px-2 py-2 rounded hover:bg-gray-100">
                Home
              </Link>
              <Link to="/courses" className="px-2 py-2 rounded hover:bg-gray-100">
                Courses
              </Link>
              <Link to="/my-courses" className="px-2 py-2 rounded hover:bg-gray-100">
                My Courses
              </Link>
              <Link to="/instructor" className="px-2 py-2 rounded hover:bg-gray-100">
                Instructor
              </Link>
              <Link to="/about" className="px-2 py-2 rounded hover:bg-gray-100">
                About us
              </Link>
              <Link to="/contact" className="px-2 py-2 rounded hover:bg-gray-100">
                Contact
              </Link>
              <Link to="/addtocart" className="px-2 py-2 rounded hover:bg-gray-100">
                Cart ({cartCount})
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="text-left px-2 py-2 rounded hover:bg-gray-100 text-red-600"
              >
                Logout
              </button>
            </div>

            <div className="mt-4">
              <p className="text-xs uppercase tracking-wider text-gray-500 px-2">Categories</p>
              <div className="mt-2 grid gap-1 max-h-48 overflow-y-auto pr-1">
                {categoryLinks.map((cat) => (
                  <Link
                    key={cat.id}
                    to={cat.href}
                    className="px-2 py-2 rounded text-sm hover:bg-gray-100"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </nav>
  );
};

export default Appbar;
