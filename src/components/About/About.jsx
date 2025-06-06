import { Link } from "react-router-dom";
<<<<<<< HEAD
import AnimatedHeader from "../AnimatedHeader.jsx/AnimatedHeader";

export default function About() {
  return (
    <div className="bg-gradient-to-r from-[#E0F7FA] to-[#A7FFEB] text-[#004D40]">
      {/* Hero Section */}
      <AnimatedHeader title="About" />

      {/* Brand Story Section */}
      <section className="py-16 px-8">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-4xl font-serif font-semibold text-[#00B0FF] mb-8">
            Our Story
          </h2>
          <p className="text-lg text-[#004D40] max-w-3xl mx-auto leading-relaxed">
            At Elisa Make Over, we believe that every individual deserves to
            feel beautiful, confident, and radiant. Our founder, Elisa, has
            carefully crafted each makeup look to celebrate the uniqueness of
            each person. Whether it's for a wedding, a photoshoot, or a special
            event, we aim to bring out the best version of you.
            <br />
            Our makeup artistry blends artistry with high-end products to create
            flawless looks, ensuring that you shine your brightest on your
            special day.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-8 bg-[#A7FFEB]">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-4xl font-serif font-semibold text-[#00B0FF] mb-8">
            Meet The Experts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
            {/* Team Member 1 */}
            <div className="bg-white shadow-xl rounded-lg overflow-hidden transition-transform transform hover:scale-105">
              <img
                src="https://path-to-your-team-image.jpg"
                alt="Elisa Johnson"
                className="rounded-full w-40 h-40 mx-auto mb-6 shadow-lg"
              />
              <h3 className="text-xl font-serif text-[#004D40] font-semibold mb-2">
                Elisa Johnson
              </h3>
              <p className="text-sm text-[#004D40]">
                Founder & Lead Makeup Artist
              </p>
            </div>
            {/* Team Member 2 */}
            <div className="bg-white shadow-xl rounded-lg overflow-hidden transition-transform transform hover:scale-105">
              <img
                src="https://path-to-your-team-image.jpg"
                alt="Sophie Lee"
                className="rounded-full w-40 h-40 mx-auto mb-6 shadow-lg"
              />
              <h3 className="text-xl font-serif text-[#004D40] font-semibold mb-2">
                Sophie Lee
              </h3>
              <p className="text-sm text-[#004D40]">Senior Makeup Artist</p>
            </div>
            {/* Team Member 3 */}
            <div className="bg-white shadow-xl rounded-lg overflow-hidden transition-transform transform hover:scale-105">
              <img
                src="https://path-to-your-team-image.jpg"
                alt="Ava Brown"
                className="rounded-full w-40 h-40 mx-auto mb-6 shadow-lg"
              />
              <h3 className="text-xl font-serif text-[#004D40] font-semibold mb-2">
                Ava Brown
              </h3>
              <p className="text-sm text-[#004D40]">Makeup Artist</p>
=======
import AnimatedHeader from "../AnimatedHeader/AnimatedHeader.jsx";
// import "./about.css";

export default function About() {
  return (
    <div className="bg-gradient-to-r from-[#F7F0E3] to-[#FAF3E0] text-[#2E2C29]">
      <AnimatedHeader title="About" />

      {/* About Section */}
      <section className="pt-24 sm:pt-32 lg:pt-40 overflow-hidden">
        <div className="px-8 mx-auto sm:px-10 lg:px-12 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            {/* Text Content */}
            <div className="space-y-12">
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-extrabold leading-tight text-[#2E2C29]">
                Hello, we're <span className="text-[#FF6F61]">Elisa</span> Home
                Salon
              </h2>
              <p className="text-lg sm:text-xl leading-relaxed text-[#2E2C29] max-w-3xl tracking-wide font-light">
                Welcome to a world of beauty, elegance, and sophistication where
                every look is a masterpiece. We specialize in creating looks
                that empower you to feel confident, radiant, and unforgettable.
                Makeup is not just about enhancement—it’s about creating
                timeless elegance, making you feel graceful and confident. We
                make sure to intensify your natural beauty for each of your
                special events. Together, we embark on a journey of
                transformation, where your vision meets our artistry. We help
                you create a personalized look that emphasizes your inner
                beauty, ensuring you leave a lasting impression wherever you go.
              </p>
            </div>

            {/* Image Section */}
            <div className="relative flex justify-center">
              <img
                className="relative w-full max-w-4xl mx-auto rounded-3xl border-8 border-gradient-to-r from-[#FF6F61] via-[#FFAD60] to-[#FF6F61] shadow-2xl"
                src="https://desertrainskin.com/wp-content/uploads/2023/11/girl-img1.webp"
                alt="Elisa"
              />
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
            </div>
          </div>
        </div>
      </section>

<<<<<<< HEAD
      {/* Vision & Values Section */}
      <section className="py-16 px-8 bg-[#E0F7FA]">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-4xl font-serif font-semibold text-[#00B0FF] mb-8">
            Our Vision & Values
          </h2>
          <p className="text-lg text-[#004D40] max-w-3xl mx-auto leading-relaxed">
            Our mission is to make every client feel like a star, using artistry
            to create flawless makeup that enhances your natural beauty. We
            believe in high standards of professionalism, creativity, and
            personalization, ensuring that each look is tailored to your needs
            and desires.
            <br />
            We value inclusivity, quality, and customer satisfaction. Our
            products are carefully selected to give you the best results, making
            you feel elegant and confident in every moment.
          </p>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-[#FF6F61] py-16 px-8 text-center">
        <h2 className="text-4xl font-serif font-semibold text-white mb-6">
          Let Us Make You Shine
        </h2>
        <p className="text-lg text-white mb-8">
          Ready to feel like the best version of yourself? Let our expert team
          bring your beauty vision to life. Whether for a special occasion or
          just because, we are here to help you shine.
        </p>
        <Link
          to="/contact"
          className="bg-[#A7FFEB] text-[#004D40] py-4 px-8 rounded-full text-lg font-semibold transition duration-300 transform hover:scale-105 hover:bg-[#FFDAB9]"
        >
          Book Your Makeover
=======
      {/* Call to Action Section */}
      <section className=" py-16 sm:py-20 text-center shadow-lg">
        <h3 className="text-3xl sm:text-4xl font-semibold mb-6">
          Ready to Elevate Your Beauty? Begin Your Glamorous Transformation
          Today!
        </h3>
        <p className="text-lg sm:text-xl mb-8 p-10">
          Whether it’s your wedding day, a photoshoot, or any other special
          occasion, we make you feel like royalty. We create looks that embody
          your elegance and sophistication.
        </p>
        <Link to="/contact">
          <button className="inline-flex items-center px-8 py-4 text-white bg-[#1A237E] rounded-full hover:bg-[#0d1b56] focus:ring-4 focus:ring-[#1A237E] transition-all transform hover:scale-105 shadow-2xl">
            Book Your Slots
            <svg
              className="w-5 h-5 ml-3 -mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
        </Link>
      </section>
    </div>
  );
}
