import React from "react";
<<<<<<< HEAD
import AnimatedHeader from "../AnimatedHeader.jsx/AnimatedHeader";
import contactImg from "../../assets/contact.png";

const Contact = () => {
  return (
    <div className="bg-[#E0F7FA] text-[#333333]">
=======
import AnimatedHeader from "../AnimatedHeader/AnimatedHeader.jsx";
import ContactForm from "../contactform/Contactfrom";
const Contact = () => {
  return (
    <div className="bg-[#FAF3E0] text-[#2E2C29]">
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
      {/* Header Section */}
      <AnimatedHeader title="Contact" />

      {/* Contact Section */}
      <section className="py-12 px-4 md:px-12 lg:px-20 relative">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Contact Form */}
          <div className="relative z-10 bg-transparent p-6 rounded-xl shadow-lg border-2 border-[#ddd] overflow-hidden">
<<<<<<< HEAD
            <h2 className="text-3xl font-extrabold text-[#00B0FF] mb-4">
=======
            <h2 className="text-3xl font-extrabold text-[#1A237E] mb-4">
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
              Contact Us
            </h2>
            <p className="text-[#757575] text-lg mb-6 leading-relaxed">
              We’d love to hear from you. Please fill out the form below, and we
              will get back to you as soon as possible.
            </p>

<<<<<<< HEAD
            <form action="#" method="POST">
              {/* Name Field */}
              <div className="mb-5">
                <label
                  htmlFor="name"
                  className="block text-lg font-semibold text-[#333333] mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  className="w-full p-4 rounded-xl border-2 border-[#ddd] bg-transparent focus:border-[#A8E000] focus:ring-2 focus:ring-[#A8E000] shadow-md text-[#333333] text-lg"
                  required
                />
              </div>

              {/* Email Field */}
              <div className="mb-5">
                <label
                  htmlFor="email"
                  className="block text-lg font-semibold text-[#333333] mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  className="w-full p-4 rounded-xl border-2 border-[#ddd] bg-transparent focus:border-[#A8E000] focus:ring-2 focus:ring-[#A8E000] shadow-md text-[#333333] text-lg"
                  required
                />
              </div>

              {/* Message Field */}
              <div className="mb-5">
                <label
                  htmlFor="message"
                  className="block text-lg font-semibold text-[#333333] mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your message here"
                  rows="5"
                  className="w-full p-4 rounded-xl border-2 border-[#ddd] bg-transparent focus:border-[#A8E000] focus:ring-2 focus:ring-[#A8E000] shadow-md text-[#333333] text-lg"
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center">
                <button
                  type="submit"
                  className="bg-[#00B0FF] text-white py-3 px-8 rounded-xl shadow-xl hover:bg-[#FFEB3B] transition-all duration-200"
                >
                  Send Message
                </button>
              </div>
            </form>
=======
            <ContactForm />
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
          </div>

          {/* Right Side - Image */}
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <img
<<<<<<< HEAD
              src="https://images.pexels.com/photos/1200636/pexels-photo-1200636.jpeg?auto=compress&cs=tinysrgb&w=600"
=======
              src="https://images.pexels.com/photos/29354290/pexels-photo-29354290/free-photo-of-elegant-portrait-of-a-glamorous-woman.jpeg?auto=compress&cs=tinysrgb&w=600"
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
              alt="Luxurious Salon"
              className="object-cover w-full h-full opacity-80"
            />
            <div className="absolute inset-0 bg-black opacity-30"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
