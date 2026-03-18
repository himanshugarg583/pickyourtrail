import React, { useEffect } from "react";
import { useState } from "react";
import Phone from "../Phone";

const honeymoonDestinations = [
  {
    name: "Maldives Romantic Escape",
    image: "/images/maldives.jpg",
    description: "Experience a dreamy stay in overwater villas with crystal-clear lagoons.",
    price: "Starting from $2,999",
  },
  {
    name: "Paris City of Love",
    image: "/images/Paris.jpg",
    description: "Stroll through iconic streets and enjoy a romantic Seine River cruise.",
    price: "Starting from $4,500",
  },
  {
    name: "Bali Bliss Retreat",
    image: "/images/Bali/bali1.jpg",
    description: "Stay in private pool villas and indulge in tropical serenity.",
    price: "Starting from $3,200",
  },
  {
    name: "Santorini Sunsets",
    image: "/images/santorini_honeymoon.jpg",
    description: "Capture stunning sunsets and enjoy luxurious Greek hospitality.",
    price: "Starting from $5,100",
  },
  {
    name: "Swiss Alps Adventure",
    image: "/images/swiss_honeymoon.jpg",
    description: "Explore snowy mountains and cozy up in charming Alpine villages.",
    price: "Starting from $6,000",
  },
];

const InternationalHoneymoon = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  

  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % honeymoonDestinations.length);
  };

  const prevSlide = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? honeymoonDestinations.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="p-6 bg-gradient-to-b from-pink-100 to-white min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-8 text-pink-700">
        International Honeymoon Packages
      </h1>

      {/* Image Carousel */}
      <div className="relative w-full max-w-[1400px] mx-auto mb-12 overflow-hidden rounded-2xl shadow-xl">
        <img
          src={honeymoonDestinations[activeIndex].image}
          alt={honeymoonDestinations[activeIndex].name}
          className="w-full h-80 object-cover"
        />
        <div className="absolute top-0 left-0 w-full h-full flex justify-between items-center px-4">
          <button
            className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-200"
            onClick={prevSlide}
          >
            &#9664;
          </button>
          <button
            className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-200"
            onClick={nextSlide}
          >
            &#9654;
          </button>
        </div>
      </div>

      {/* Destination Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {honeymoonDestinations.map((destination, index) => (
          <div
            key={index}
            className="rounded-2xl overflow-hidden shadow-md bg-white hover:scale-105 transition-transform duration-300"
          >
            <img
              src={destination.image}
              alt={destination.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-2xl font-semibold text-gray-700 mb-2">
                {destination.name}
              </h2>
              <p className="text-gray-600 mb-4">{destination.description}</p>
              <p className="text-pink-600 font-bold">{destination.price}</p>
            </div>
          </div>
        ))}
      </div>
      <Phone/>
    </div>
  );
};

export default InternationalHoneymoon;
