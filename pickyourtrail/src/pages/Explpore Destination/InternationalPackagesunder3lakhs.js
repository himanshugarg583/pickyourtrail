import React, { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Phone from "../Phone";
// import { packagesUnder50K } from "@/data/packageData";

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
};

export const packagesUnder3Lakhs = [
    {
      name: "Maldives Luxury Escape",
      rating: 5.0,
      roomTypes: "Overwater Villa, Beachfront Suite",
      nights: "5 Days / 4 Nights",
      tags: ["Luxury", "Honeymoon", "Beach"],
      includes: "Private Villa, All-Inclusive Meals, Seaplane Transfers, Snorkeling Adventure",
      price: 299999,
      image: "/images/maldives.jpg",
    },
    {
      name: "Switzerland Scenic Getaway",
      rating: 4.9,
      roomTypes: "Mountain View Chalet, Deluxe Room",
      nights: "7 Days / 6 Nights",
      tags: ["Alps", "Nature", "Luxury"],
      includes: "Accommodation, Glacier Express Ride, City Tours, Swiss Travel Pass",
      price: 295000,
      image: "/images/Switzerland.jpg",
    },
    {
      name: "Japan Cherry Blossom Tour",
      rating: 4.8,
      roomTypes: "Luxury Hotel, Traditional Ryokan",
      nights: "6 Days / 5 Nights",
      tags: ["Culture", "Nature", "Gastronomy"],
      includes: "Accommodation, Bullet Train Pass, Guided Tours, Cherry Blossom Sightseeing",
      price: 285000,
      image: "/images/Japan.jpg",
    },
    {
      name: "Greece Romantic Odyssey",
      rating: 4.7,
      roomTypes: "Sea View Suite, Boutique Villa",
      nights: "8 Days / 7 Nights",
      tags: ["Honeymoon", "Luxury", "Historical"],
      includes: "Accommodation, Santorini Cruise, Guided Athens Tours, Island Transfers",
      price: 299500,
      image: "/images/Greece.jpg",
    },
    {
      name: "South Africa Wildlife Adventure",
      rating: 4.8,
      roomTypes: "Luxury Safari Lodge, Private Cabin",
      nights: "7 Days / 6 Nights",
      tags: ["Adventure", "Nature", "Luxury"],
      includes: "Luxury Lodge, Guided Safari Tours, Private Transfers, All Meals",
      price: 298000,
      image: "/images/Southafrica.jpg",
    },
    {
      name: "New Zealand Premium Discovery",
      rating: 4.9,
      roomTypes: "Luxury Lodge, Executive Suite",
      nights: "9 Days / 8 Nights",
      tags: ["Adventure", "Nature", "Luxury"],
      includes: "Luxury Accommodation, Helicopter Ride, Milford Sound Cruise, Transfers",
      price: 299999,
      image: "/images/Newzealand/Newzealand.jpg",
    },
  ];
  
  

const InternationalPackagesUnder3lakhs = () => {


  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <header className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url('/images/Thailand.jpg')` }}>
        <div className="bg-black bg-opacity-50 h-full flex items-center justify-center">
          <h1 className="text-white text-4xl font-bold">International Packages Under 3lakhs</h1>
        </div>
      </header>

      {/* Introduction Section */}
      <section className="py-10 px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Unforgettable Journeys on a Budget</h2>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Discover handpicked international travel packages under 3Lakhs that promise unforgettable experiences without breaking the bank. Enjoy exotic destinations, cultural experiences, and scenic beauty.
        </p>
      </section>

      {/* Packages Carousel */}
      <section className="py-8 px-6">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6">Top Picks for Budget Travelers</h3>
        <Carousel responsive={responsive} infinite autoPlay autoPlaySpeed={3000} className="mb-8">
          {packagesUnder3Lakhs.map((pkg, index) => (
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

export default InternationalPackagesUnder3lakhs;
