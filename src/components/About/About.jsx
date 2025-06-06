import { Link } from "react-router-dom";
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
            </div>
          </div>
        </div>
      </section>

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
        </Link>
      </section>
    </div>
  );
}
