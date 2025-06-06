<<<<<<< HEAD
import AnimatedHeader from "../AnimatedHeader.jsx/AnimatedHeader";

const services = [
  {
    name: "Spa",
    image:
      "https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "Indulge in a world of relaxation with our premium spa treatments, designed to rejuvenate your mind, body, and soul.",
    price: "₹120",
  },
  {
    name: "Haircut",
    image:
      "https://images.pexels.com/photos/4981475/pexels-photo-4981475.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "Discover a personalized style with our expert haircuts tailored to enhance your unique look.",
    price: "₹60",
  },
  {
    name: "Makeup",
    image:
      "https://images.pexels.com/photos/7755291/pexels-photo-7755291.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "Enhance your natural beauty with our professional makeup artistry for any occasion.",
    price: "₹150",
  },
  {
    name: "Facial",
    image:
      "https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "Experience radiant skin with our luxurious, customized facial treatments.",
    price: "₹90",
  },
];

export default function Services() {
  return (
    <div className="bg-[#E1F5FE] text-[#004D40]">
      {/* Page Header */}
      <AnimatedHeader title="Services" />

      {/* Services Section */}
      <section className="py-16 px-6 md:px-12 lg:px-24">
        <div className="grid gap-10 md:gap-12 lg:grid-cols-2 max-w-screen-xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-shadow duration-300"
              style={{ height: "350px" }}
            >
              {/* Service Image */}
              <div className="md:w-1/2 h-[350px] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Service Details */}
              <div className="md:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-[#00BFAE] mb-2">
                    {service.name}
                  </h2>
                  <p className="text-[#004D40] text-base md:text-lg leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <p className="text-xl font-semibold text-[#FF7043]">
                    {service.price}
                  </p>
                  <a
                    href={`https://wa.me/9022755384?text=I am interested in booking the ${service.name} service.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#00BFAE] text-white px-5 py-2 rounded-full text-sm md:text-base font-medium hover:bg-[#00897B] transition-colors"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          ))}
=======
import AnimatedHeader from "../AnimatedHeader/AnimatedHeader.jsx";
import Card from "../Card/Card.jsx";

export default function Services() {
  return (
    <div className="bg-[#FAF3E0] text-[#2E2C29]">
      {/* Page Header */}
      <AnimatedHeader title="Services" />

      <section className="bg-gradient-to-br py-16 px-8 rounded-3xl shadow-2xl">
        <div className="grid gap-6 md:gap-8 lg:grid-cols-3 max-w-screen-xl mx-auto">
          <Card />
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
        </div>
      </section>
    </div>
  );
}
