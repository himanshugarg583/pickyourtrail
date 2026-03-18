import React, { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ImageCarousel from "../../components/ImageCarousel";
import Phone from "../Phone";

const luxuryDestinations = [
  {
    name: "Maldives Escape",
    description: "Experience unparalleled luxury in overwater villas with ocean views.",
    price: "$5,999",
    image: "/images/maldives.jpg",
  },
  {
    name: "Swiss Alpine Retreat",
    description: "Stay in a private chalet amidst the scenic Swiss Alps.",
    price: "$4,299",
    image: "/images/Switzerland.jpg",
  },
  {
    name: "Dubai Extravaganza",
    description: "Enjoy private chauffeur service and 5-star accommodations.",
    price: "$7,499",
    image: "/images/Dubai/Dubai.jpg",
  },
  {
    name: "Bora Bora Paradise",
    description: "Indulge in the most exclusive resorts in French Polynesia.",
    price: "$6,799",
    image: "/images/Borabora.jpg",
  },
];

const LuxuryPackages = () => {
     


  const responsive = {
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
    tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
  };

  return (
    <div className="min-h-screen bg-gray-100">
        <ImageCarousel />
      <header className="text-center py-10 bg-gradient-to-r from-purple-600 to-indigo-700 text-white">
        <h1 className="text-4xl font-bold">Luxury Travel Packages</h1>
        <p className="text-lg mt-2">
          Discover the finest experiences and luxurious destinations curated for you.
        </p>
      </header>

      <div className="container mx-auto px-5 py-10">
        <Carousel responsive={responsive} infinite autoPlay autoPlaySpeed={3000}>
          {luxuryDestinations.map((destination, index) => (
            <div key={index} className="p-4">
              <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <h2 className="text-2xl font-bold">{destination.name}</h2>
                  <p className="mt-2 text-gray-600">{destination.description}</p>
                  <p className="mt-4 text-lg font-semibold text-indigo-600">{destination.price}</p>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </div>

      <Phone/>
    </div>
  );
};

export default LuxuryPackages;
