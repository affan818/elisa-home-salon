import React, { useEffect, useState } from "react";

function AnimatedHeader({ title }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate(true); // Trigger animation after a delay
    }, 100); // 100ms delay for smooth animation start
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <header className="relative h-[70vh] flex items-center justify-center overflow-hidden transition-all duration-500">
        <img
          src="https://images.pexels.com/photos/9957292/pexels-photo-9957292.jpeg?auto=compress&cs=tinysrgb&w=600"
          alt="Header Background"
          className="object-cover w-full h-full absolute inset-0"
          style={{
            objectFit: "cover", // Ensure the image fills the header area without stretching
            objectPosition: "center", // Keep the image centered
          }}
        />
        <div className="absolute inset-0 bg-[#E0F7FA] opacity-40"></div>{" "}
        {/* Updated overlay */}
        <h1
          className={`text-5xl md:text-6xl font-bold text-[#00B0FF] z-10 transform ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          } transition-all duration-1000 ease-in-out`}
        >
          {title}
        </h1>
      </header>
    </>
  );
}

export default AnimatedHeader;
