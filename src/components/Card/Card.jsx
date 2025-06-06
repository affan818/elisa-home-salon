<<<<<<< HEAD
import React from "react";

function Card({ title, btnText = "Visit Me" }) {
  console.log(title);
  return (
    <div className="relative h-[400px] w-[300px] rounded-md group shadow-lg transition-transform transform hover:scale-105">
      <img
        src="https://images.unsplash.com/photo-1546961329-78bef0414d7c?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTB8fHVzZXJ8ZW58MHx8MHx8&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=60"
        alt="AirMax Pro"
        className="z-0 h-full w-full rounded-md object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#00FF7F] to-transparent"></div>{" "}
      {/* Fresh Gradient */}
      <div className="absolute bottom-4 left-4 text-left opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h1 className="text-lg font-semibold text-white">{title}</h1>
        <p className="mt-2 text-sm text-[#FF6F61]">
          {" "}
          {/* Coral Text */}
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi,
          debitis?
        </p>
        <button className="mt-2 inline-flex cursor-pointer items-center text-sm font-semibold text-white bg-[#FFD700] hover:bg-[#FF6F61] rounded-lg px-4 py-2 transition-colors duration-300">
          {btnText} →
        </button>
      </div>
    </div>
=======
import data from "../../../servicesData.json";
import { Link } from "react-router-dom";
function Card() {
  return (
    <>
      {data.map((card) => (
        <div
          key={card.id}
          className="relative h-[400px] w-[300px] rounded-md group cursor-pointer"
        >
          <Link to={`/${card.page}`}>
            <img
              src={card.img}
              alt={card.alt}
              className="z-0 h-full w-full rounded-md object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#36454F] to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-left">
              <h1 className="text-5xl font-semibold text-white">{card.name}</h1>
              <p className="mt-2 text-sm text-[#FFF5E1]"></p>
              <button className="mt-2 inline-flex cursor-pointer items-center text-sm font-semibold text-white bg-[#FF3D3D] hover:bg-[#921717] rounded-lg px-4 py-2">
                View services →
              </button>
            </div>
          </Link>
        </div>
      ))}
    </>
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
  );
}

export default Card;
