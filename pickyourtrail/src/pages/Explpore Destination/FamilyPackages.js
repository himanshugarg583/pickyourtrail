import React, { useEffect } from "react";
import { useState } from "react";
import "tailwindcss/tailwind.css";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { familyDestinations } from "../../assets/familyDestinations";
import Phone from "../Phone";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};



const FamilyPackages = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  
  
    const nextSlide = () => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % familyDestinations.length);
    };
  
    const prevSlide = () => {
      setActiveIndex((prevIndex) =>
        prevIndex === 0 ? familyDestinations.length - 1 : prevIndex - 1
      );
    };

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4 md:px-12">
      <h1 className="text-4xl font-extrabold text-center text-blue-600 mb-8">
        Family Vacation Packages
      </h1>

      <div className="relative w-full max-w-[1400px] mx-auto mb-12 overflow-hidden rounded-2xl shadow-xl">
        <img
          src={familyDestinations[activeIndex].image}
          alt={familyDestinations[activeIndex].name}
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

      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Popular Family Destinations
        </h2>
        <Carousel responsive={responsive} infinite={true} autoPlay={true} autoPlaySpeed={3000}>
          {familyDestinations.map((destination, index) => (
            <div
              key={index}
              className="p-4 hover:scale-105 transition transform duration-300"
            >
              <div className="rounded-lg shadow-lg overflow-hidden bg-white">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-52 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800">
                    {destination.name}
                  </h3>
                  <p className="text-gray-600 mt-2">{destination.description}</p>
                  <button
                    className="mt-4 w-full bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded-lg"
                    // onClick={() => setSelectedPackage(destination)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </div>

      {/* {selectedPackage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-11/12 md:w-2/3 lg:w-1/2">
            <h2 className="text-2xl font-bold mb-4">{selectedPackage.name}</h2>
            <p>{selectedPackage.description}</p>
            <button
              className="mt-4 bg-red-500 hover:bg-red-700 text-white py-2 px-4 rounded-lg"
              onClick={() => setSelectedPackage(null)}
            >
              Close
            </button>
          </div>
        </div>
      )} */}

      {/* Call Us Sticky GIF */}
        <Phone/>
    </div>
  );
};

export default FamilyPackages;
