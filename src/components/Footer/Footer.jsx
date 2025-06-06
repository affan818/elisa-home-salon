import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#00B8D9] to-[#A8E6CF] text-[#2A4D6E] py-8 px-4">
      <div className="mx-auto w-full max-w-screen-xl">
        <div className="md:flex md:justify-between mb-8">
          {/* Logo */}
          <div className="mb-6 md:mb-0">
            <Link to="/" className="flex items-center">
              <img
                src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
                className="mr-3 h-16 rounded-full shadow-lg"
                alt="Elisa Make Over Logo"
              />
            </Link>
          </div>

          {/* Quick Links and Follow Us */}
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
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="hover:text-[#FFEB3B] transition duration-300"
                  >
                    About Us
                  </Link>
                </li>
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
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center hover:text-[#FFEB3B] transition duration-300"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="my-6 border-[#00B8D9] sm:mx-auto" />

        {/* Footer Bottom */}
        <div className="sm:flex sm:items-center sm:justify-between text-center text-sm text-[#2A4D6E]">
          <span>© 2023 Elisa Make Over. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
}
