import React, { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Phone from "../Phone";

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
};

export const packagesUnder75K = [
    {
      name: "Bali Budget Bliss",
      rating: 4.5,
      roomTypes: "Standard Room, Deluxe Room",
      nights: "4 Days / 3 Nights",
      tags: ["Beach", "Culture", "Affordable"],
      includes: "Accommodation, Breakfast, Airport Transfers, Guided Sightseeing",
      price: 69999,
      image: "/images/Bali/bali1.jpg",
    },
    {
      name: "Thailand Getaway",
      rating: 4.7,
      roomTypes: "Sea View Room, Pool Villa",
      nights: "5 Days / 4 Nights",
      tags: ["Adventure", "Shopping", "Nature"],
      includes: "Accommodation, Guided Tours, Phi Phi Island Trip, Airport Transfers",
      price: 73999,
      image: "/images/Thailand.jpg",
    },
    {
      name: "Dubai Discovery Deal",
      rating: 4.8,
      roomTypes: "Luxury Suite, Standard Room",
      nights: "3 Days / 2 Nights",
      tags: ["Desert Safari", "City Tour", "Budget"],
      includes: "Accommodation, Dhow Cruise, Desert Safari, Transfers",
      price: 74999,
      image: "/images/Dubai/Dubai.jpg",
    },
    {
      name: "Sri Lanka Explorer",
      rating: 4.6,
      roomTypes: "Heritage Room, Garden View Room",
      nights: "6 Days / 5 Nights",
      tags: ["Heritage", "Nature", "Adventure"],
      includes: "Accommodation, Sightseeing, Tea Plantation Visit, Transfers",
      price: 72500,
      image: "/images/Sri Lanka/SriLanka.jpg",
    },
    {
      name: "Vietnam Discovery Delight",
      rating: 4.4,
      roomTypes: "River View Room, Superior Room",
      nights: "5 Days / 4 Nights",
      tags: ["Culture", "Street Food", "Nature"],
      includes: "Accommodation, Mekong Delta Tour, Transfers, Guided City Tours",
      price: 70999,
      image: "/images/Vietnam.jpg",
    },
  ];
  

const InternationalPackagesUnder75K = () => {

    

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <header className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url('/images/ayana.jpg')` }}>
        <div className="bg-black bg-opacity-50 h-full flex items-center justify-center">
          <h1 className="text-white text-4xl font-bold">International Packages Under 75K</h1>
        </div>
      </header>

      {/* Introduction Section */}
      <section className="py-10 px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Unforgettable Journeys on a Budget</h2>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Discover handpicked international travel packages under 75K that promise unforgettable experiences without breaking the bank. Enjoy exotic destinations, cultural experiences, and scenic beauty.
        </p>
      </section>

      {/* Packages Carousel */}
      <section className="py-8 px-6">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6">Top Picks for Budget Travelers</h3>
        <Carousel responsive={responsive} infinite autoPlay autoPlaySpeed={3000} className="mb-8">
          {packagesUnder75K.map((pkg, index) => (
            <div key={index} className="p-4">
              <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                <img src={pkg.image} alt={pkg.name} className="w-full h-52 object-cover" />
                <div className="p-4">
                  <h4 className="text-lg font-bold text-gray-800 mb-2">{pkg.name}</h4>
                  <p className="text-gray-600 mb-2">{pkg.nights}</p>
                  <p className="text-gray-600 mb-4">{pkg.includes}</p>
                  <p className="text-green-600 font-semibold">Starting at ₹{pkg.price}</p>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-10 bg-green-50">
        <div className="text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Why Travel with Us?</h3>
          <p className="text-gray-600 mb-6">
            Experience the best of international travel with unbeatable packages, personalized support, and exclusive deals.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-white shadow-md rounded-lg">
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Handpicked Destinations</h4>
              <p className="text-gray-600">Curated travel experiences to meet your budget and expectations.</p>
            </div>
            <div className="p-4 bg-white shadow-md rounded-lg">
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Affordable Luxury</h4>
              <p className="text-gray-600">Enjoy premium experiences without overspending.</p>
            </div>
            <div className="p-4 bg-white shadow-md rounded-lg">
              <h4 className="text-lg font-semibold text-gray-800 mb-2">24/7 Travel Assistance</h4>
              <p className="text-gray-600">We're here to help every step of your journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-12 bg-gray-800 text-white text-center">
        <h3 className="text-3xl font-bold mb-4">Ready to Explore?</h3>
        <p className="mb-6">Book your dream international package under 50K now and create lifelong memories.</p>
        <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold">View All Packages</button>
      </section>
      <Phone/>
    </div>
  );
};

export default InternationalPackagesUnder75K;
