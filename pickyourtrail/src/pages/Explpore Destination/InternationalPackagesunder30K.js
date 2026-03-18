import React, { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { FaTimes} from "react-icons/fa";
import Phone from "../Phone";

const packagesUnder30K = [
  {
    name: "Thailand Getaway",
    description: "Explore the beaches and culture of Thailand on a budget.",
    price: "₹29,500",
    image: "/images/thailand.jpg",
  },
  {
    name: "Bali Bliss",
    description: "Discover the tranquil landscapes and beaches of Bali.",
    price: "₹28,000",
    image: "/images/Bali/bali1.jpg",
  },
  {
    name: "Vietnam Adventure",
    description: "Experience the vibrant cities and scenic countryside.",
    price: "₹27,500",
    image: "/images/vietnam.jpg",
  },
  {
    name: "Sri Lanka Escape",
    description: "Enjoy the lush landscapes and ancient ruins.",
    price: "₹29,000",
    image: "/images/Sri Lanka/SriLanka.jpg",
  },
];

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
};

const InternationalPackagesUnder30K = () => {
 
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <header
        className="relative h-80 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/Sri Lanka/SriLanka.jpg')" }}
      >
        <div className="bg-black bg-opacity-50 h-full flex items-center justify-center text-white">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold">International Trips Under ₹30,000</h1>
            <p className="text-lg mt-2">
              Explore exotic destinations without breaking the bank.
            </p>
            <button className="bg-indigo-500 px-6 py-3 mt-4 text-white rounded-md hover:bg-indigo-600">
              Book Now
            </button>
          </div>
        </div>
      </header>

      {/* Packages Carousel */}
      <section className="container mx-auto px-5 py-10">
        <h2 className="text-3xl font-semibold text-center mb-8">Popular International Packages</h2>
        <Carousel responsive={responsive} infinite autoPlay autoPlaySpeed={3000}>
          {packagesUnder30K.map((pkg, index) => (
            <div key={index} className="p-4">
              <div className="bg-white shadow-lg rounded-xl overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-4">
                  <h2 className="text-2xl font-semibold">{pkg.name}</h2>
                  <p className="mt-2 text-gray-600">{pkg.description}</p>
                  <p className="mt-4 text-lg font-semibold text-indigo-600">{pkg.price}</p>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </section>

      {/* Budget Travel Benefits Section */}
      <section className="bg-gradient-to-r from-green-50 to-blue-50 py-10">
        <div className="container mx-auto px-5">
          <h2 className="text-3xl font-semibold text-center mb-6">Why Choose Budget International Packages?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Affordable Adventures</h3>
              <p className="text-gray-600">Experience exotic destinations at unbeatable prices.</p>
            </div>
            <div className="bg-white p-6 shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Value for Money</h3>
              <p className="text-gray-600">Enjoy curated packages that maximize your experience.</p>
            </div>
            <div className="bg-white p-6 shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Hassle-Free Travel</h3>
              <p className="text-gray-600">Seamless booking and travel arrangements.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-10">
        <div className="container mx-auto px-5">
          <h2 className="text-3xl font-semibold text-center mb-8">Traveler Experiences</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <p className="italic text-gray-600">
                "Bali was a dream come true, and I stayed within budget! Highly recommend it."
              </p>
              <p className="mt-3 text-indigo-600 font-semibold">- Priya S.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <p className="italic text-gray-600">
                "Thailand getaway was affordable and unforgettable. Great service!"
              </p>
              <p className="mt-3 text-indigo-600 font-semibold">- Rahul K.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <p className="italic text-gray-600">
                "Sri Lanka was peaceful and beautiful. I can't believe I did it under ₹30,000."
              </p>
              <p className="mt-3 text-indigo-600 font-semibold">- Neha M.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="bg-indigo-600 py-10 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-semibold">Plan Your International Budget Getaway Today!</h2>
          <p className="mt-2">
            Limited time offers for budget-friendly trips to exotic locations.
          </p>
          <button className="bg-white text-indigo-600 px-6 py-3 mt-4 rounded-md hover:bg-indigo-50">
            Explore More Deals
          </button>
        </div>
      </section>

      {/* Footer */}
      <Phone/>
    </div>
  );
};

export default InternationalPackagesUnder30K;
