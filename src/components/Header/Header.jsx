import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
<<<<<<< HEAD
=======
import logo from "../../assets/Logo.png";
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="shadow-lg sticky top-0 z-50">
<<<<<<< HEAD
      <nav className="bg-gradient-to-r from-[#A8E6CF] via-[#00B8D9] to-[#A8E6CF] bg-opacity-95 border-gray-200 px-4 lg:px-6 py-3 transition-all duration-300">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
          <Link to="/" className="flex items-center">
            <img
              src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
              className="mr-3 h-16 rounded-full shadow-lg"
              alt="Elisa Make Over Logo"
            />
=======
      <nav className="bg-gradient-to-r from-[#FFDEE9] via-[#B5FFFC] to-[#FFAFBD] bg-opacity-95 border-gray-200 px-4 lg:px-6 py-3 transition-all duration-300">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
          <Link to="/" className="flex items-center">
            <img src={logo} className="mr-3 h-24" alt="Logo" />
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
          </Link>

          {/* Mobile menu toggle button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={toggleMenu}
<<<<<<< HEAD
              className="text-[#FF6F61] hover:bg-[#FFEB3B] focus:ring-4 focus:ring-[#FFEB3B] p-2 rounded-lg transition-all duration-300"
=======
              className="text-[#FF3D3D] hover:bg-[#FFD1E1] focus:ring-4 focus:ring-[#FFD1E1] p-2 rounded-lg transition-all duration-300"
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
            >
              <svg
                className={`w-6 h-6 transition-transform duration-500 ${
                  isMenuOpen ? "rotate-90 text-[#FF6F61]" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

          {/* Menu for large screens */}
          <div
            className={`lg:flex lg:w-auto lg:order-1 ${
              isMenuOpen ? "block" : "hidden"
            } w-full`}
            id="mobile-menu-2"
          >
<<<<<<< HEAD
            <ul className="flex flex-col mt-4 font-semibold lg:flex-row lg:space-x-8 lg:mt-0 text-[#2A4D6E]">
=======
            <ul className="flex flex-col mt-4 font-semibold lg:flex-row lg:space-x-8 lg:mt-0 text-[#3A0CA3]">
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 rounded-lg duration-200 ${
<<<<<<< HEAD
                      isActive ? "text-[#FFEB3B]" : "text-[#2A4D6E]"
                    } border-b border-gray-100 hover:bg-[#FFEB3B] lg:hover:bg-transparent lg:border-0 hover:text-[#FFEB3B] lg:p-0`
=======
                      isActive ? "text-[#FF6F61]" : "text-[#3A0CA3]"
                    } border-b border-gray-100 hover:bg-[#FFAFBD] lg:hover:bg-transparent lg:border-0 hover:text-[#FF3D3D] lg:p-0`
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 rounded-lg duration-200 ${
<<<<<<< HEAD
                      isActive ? "text-[#FFEB3B]" : "text-[#2A4D6E]"
                    } border-b border-gray-100 hover:bg-[#FFEB3B] lg:hover:bg-transparent lg:border-0 hover:text-[#FFEB3B] lg:p-0`
=======
                      isActive ? "text-[#FF6F61]" : "text-[#3A0CA3]"
                    } border-b border-gray-100 hover:bg-[#FFAFBD] lg:hover:bg-transparent lg:border-0 hover:text-[#FF3D3D] lg:p-0`
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
                  }
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/services"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 rounded-lg duration-200 ${
<<<<<<< HEAD
                      isActive ? "text-[#FFEB3B]" : "text-[#2A4D6E]"
                    } border-b border-gray-100 hover:bg-[#FFEB3B] lg:hover:bg-transparent lg:border-0 hover:text-[#FFEB3B] lg:p-0`
=======
                      isActive ? "text-[#FF6F61]" : "text-[#3A0CA3]"
                    } border-b border-gray-100 hover:bg-[#FFAFBD] lg:hover:bg-transparent lg:border-0 hover:text-[#FF3D3D] lg:p-0`
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
                  }
                >
                  Services
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 rounded-lg duration-200 ${
<<<<<<< HEAD
                      isActive ? "text-[#FFEB3B]" : "text-[#2A4D6E]"
                    } border-b border-gray-100 hover:bg-[#FFEB3B] lg:hover:bg-transparent lg:border-0 hover:text-[#FFEB3B] lg:p-0`
=======
                      isActive ? "text-[#FF6F61]" : "text-[#3A0CA3]"
                    } border-b border-gray-100 hover:bg-[#FFAFBD] lg:hover:bg-transparent lg:border-0 hover:text-[#FF3D3D] lg:p-0`
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
                  }
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Optional Login & Get Started Buttons */}
          <div className="hidden lg:flex items-center lg:order-2 space-x-4">
            <Link
<<<<<<< HEAD
              to="#"
              className="text-[#2A4D6E] bg-opacity-0 hover:bg-[#FFEB3B] rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FFEB3B]"
            >
              Log in
            </Link>
            <Link
              to="#"
              className="text-white bg-[#00B8D9] hover:bg-[#00A0C9] rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#00B8D9]"
            >
              Get started
            </Link>
          </div>
=======
              to="/contact"
              className="text-white bg-[#FF6F61] hover:bg-[#FF3D3D] rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#FF6F61]"
            >
              Book Now !
            </Link>
          </div>

          {/* <Link
              to="#"
              className="text-[#3A0CA3] bg-opacity-0 hover:bg-[#FFD1E1] rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FFD1E1]"
            >
              Log in
            </Link> */}
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
        </div>
      </nav>
    </header>
  );
}
