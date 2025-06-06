import React from "react";
import { Link } from "react-router-dom";
<<<<<<< HEAD
import "./footer.css";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#00B8D9] to-[#A8E6CF] text-[#2A4D6E] py-8 px-4">
=======
import logo from "../../assets/Logo.png";
import "./footer.css";
import { FaFacebook, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#FFF5E1] to-[#FFDAB9] text-[#36454F] py-8 px-4">
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
      <div className="mx-auto w-full max-w-screen-xl">
        <div className="md:flex md:justify-between mb-8">
          {/* Logo */}
          <div className="mb-6 md:mb-0">
            <Link to="/" className="flex items-center">
              <img
<<<<<<< HEAD
                src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
                className="mr-3 h-16 rounded-full shadow-lg"
=======
                src={logo}
                className="mr-3 h-20"
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
                alt="Elisa Make Over Logo"
              />
            </Link>
          </div>

          {/* Quick Links and Follow Us */}
<<<<<<< HEAD
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            <div>
              <h2 className="mb-4 text-md font-semibold uppercase tracking-widest text-[#2A4D6E]">
                Quick Links
              </h2>
              <ul className="text-[#2A4D6E] font-medium space-y-2">
                <li>
                  <Link
                    to="/"
                    className="hover:text-[#FFEB3B] transition duration-300"
=======
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3 mt-2">
            <div>
              <h2 className="mb-4 text-md font-semibold uppercase tracking-widest text-navy-blue">
                Quick Links
              </h2>
              <ul className="text-navy-blue font-medium space-y-2">
                <li>
                  <Link
                    to="/"
                    className="hover:text-[#FF6F61] transition duration-300"
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
<<<<<<< HEAD
                    className="hover:text-[#FFEB3B] transition duration-300"
=======
                    className="hover:text-[#FF6F61] transition duration-300"
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
                  >
                    About Us
                  </Link>
                </li>
<<<<<<< HEAD
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-md font-semibold uppercase tracking-widest text-[#2A4D6E]">
                Follow Us
              </h2>
              <ul className="text-[#2A4D6E] font-medium space-y-2">
                <li>
                  <a
                    href="https://github.com/hiteshchoudhary"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center hover:text-[#FFEB3B] transition duration-300"
                  >
                    Github
=======
                <li>
                  <Link
                    to="/services"
                    className="hover:text-[#FF6F61] transition duration-300"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-[#FF6F61] transition duration-300"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Follow Us  */}
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3 mt-2">
            <div>
              <h2 className="mb-4 text-md font-semibold uppercase tracking-widest text-navy-blue">
                Follow Us
              </h2>
              <ul className="text-navy-blue font-medium space-y-2">
                <li>
                  <a
                    href="https://www.facebook.com/elisa.makeover"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center hover:text-[#FF6F61] transition duration-300"
                  >
                    <FaFacebook className="mr-2" />
                    Facebook
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
                  </a>
                </li>
                <li>
                  <a
<<<<<<< HEAD
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center hover:text-[#FFEB3B] transition duration-300"
                  >
=======
                    href="https://www.instagram.com/elisa.makeover/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center hover:text-[#FF6F61] transition duration-300"
                  >
                    <FaInstagram className="mr-2" />
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

<<<<<<< HEAD
        <hr className="my-6 border-[#00B8D9] sm:mx-auto" />

        {/* Footer Bottom */}
        <div className="sm:flex sm:items-center sm:justify-between text-center text-sm text-[#2A4D6E]">
          <span>© 2023 Elisa Make Over. All Rights Reserved.</span>
=======
        <hr className="my-6 border-[#36454F] sm:mx-auto" />

        {/* Footer Bottom */}
        <div className=" text-center text-sm text-navy-blue">
          <span>© 2023 Elisa Home Salon. All Rights Reserved.</span>
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
        </div>
      </div>
    </footer>
  );
}
