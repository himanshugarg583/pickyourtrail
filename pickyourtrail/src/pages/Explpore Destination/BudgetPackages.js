import React, { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Phone from "../Phone";

const budgetDestinations = [
  {
    name: "Goa Beach Escape",
    description: "Enjoy the vibrant beaches of Goa on a budget-friendly trip.",
    price: "$299",
    image: "/images/Goa.jpg",
  },
  {
    name: "Jaipur Cultural Tour",
    description: "Explore the Pink City and its historic palaces.",
    price: "$349",
    image: "/images/Jaipur.jpg",
  },
  {
    name: "Kerala Backwater Stay",
    description: "Relax in houseboats cruising the peaceful backwaters.",
    price: "$399",
    image: "/images/Kerala.jpg",
  },
  {
    name: "Himachal Adventure",
    description: "Hike the scenic mountains of Himachal Pradesh.",
    price: "$449",
    image: "/images/Himachal.jpg",
  },
];

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
};

const BudgetPackages = () => {
 

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <header className="relative h-80 bg-cover bg-center" style={{ backgroundImage: "url('/images/hawai.jpg')" }}>
        <div className="bg-black bg-opacity-50 h-full flex items-center justify-center text-white">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold">Budget Travel Packages</h1>
            <p className="text-lg mt-2">
              Affordable destinations that deliver unforgettable experiences.
            </p>
            <button className="bg-green-500 px-6 py-3 mt-4 text-white rounded-md hover:bg-green-600">
              Discover Deals
            </button>
          </div>
        </div>
      </header>

      {/* Popular Packages Carousel */}
      <section className="container mx-auto px-5 py-10">
        <h2 className="text-3xl font-semibold text-center mb-8">Popular Budget Destinations</h2>
        <Carousel responsive={responsive} infinite autoPlay autoPlaySpeed={3000}>
          {budgetDestinations.map((destination, index) => (
            <div key={index} className="p-4">
              <div className="bg-white shadow-lg rounded-xl overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-4">
                  <h2 className="text-2xl font-semibold">{destination.name}</h2>
                  <p className="mt-2 text-gray-600">{destination.description}</p>
                  <p className="mt-4 text-lg font-semibold text-green-600">{destination.price}</p>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </section>

      {/* Why Choose Budget Travel Section */}
      <section className="bg-gradient-to-r from-blue-50 to-green-50 py-10">
        <div className="container mx-auto px-5">
          <h2 className="text-3xl font-semibold text-center mb-6">Why Choose Budget Travel?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Affordable Prices</h3>
              <p className="text-gray-600">Enjoy great experiences without breaking the bank.</p>
            </div>
            <div className="bg-white p-6 shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Customized Packages</h3>
              <p className="text-gray-600">Tailor your trip based on your preferences and budget.</p>
            </div>
            <div className="bg-white p-6 shadow-lg rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Diverse Destinations</h3>
              <p className="text-gray-600">Explore cultural, beach, and adventure destinations affordably.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-10">
        <div className="container mx-auto px-5">
          <h2 className="text-3xl font-semibold text-center mb-8">What Our Travelers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <p className="italic text-gray-600">
                "The Kerala backwater trip was beyond amazing! Excellent budget-friendly packages and seamless service."
              </p>
              <p className="mt-3 text-green-600 font-semibold">- Priya K.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <p className="italic text-gray-600">
                "Goa on a budget? Yes, it's possible! Highly recommend the package."
              </p>
              <p className="mt-3 text-green-600 font-semibold">- Ankit M.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <p className="italic text-gray-600">
                "The Himachal Adventure package was worth every penny. Loved it!"
              </p>
              <p className="mt-3 text-green-600 font-semibold">- Sneha R.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-10 text-white" style={{background: "url(/images/hawai.jpg)"}}>
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-semibold">Plan Your Affordable Getaway Now!</h2>
          <p className="mt-2">
            Don't miss out on our budget travel deals. Book today for an unforgettable experience!
          </p>
          <button className="bg-white text-green-600 px-6 py-3 mt-4 rounded-md hover:bg-green-50">
            Explore More
          </button>
        </div>
      </section>

      <Phone/>
    </div>
  );
};

export default BudgetPackages;
