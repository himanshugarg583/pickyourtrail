import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { spainHoneymoonPackages } from "../../assets/Destination";
import Phone from "../Phone";

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
};

const SpainHoneymoonPackages = () => {
  return (
    <>
    <section
        className="relative bg-cover bg-center h-[70vh] flex items-center justify-center"
        style={{ backgroundImage: "url('/images/Spain/Spain.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="text-center text-white z-10">
          <h1 className="text-5xl font-bold mb-4">Unforgettable Spain Honeymoon</h1>
          <p className="text-lg mb-6">
            Experience romance amidst stunning landscapes, historic cities, and breathtaking coastlines.
          </p>
          <a
            href="#packages"
            className="px-6 py-3 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700"
          >
            Explore Packages
          </a>
        </div>
      </section>
    <div className="min-h-screen bg-gray-50 p-8">
      
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold text-red-600 mb-4">
          Romantic Spain Honeymoon Packages
        </h1>
        <p className="text-lg text-gray-700">
          Discover romance in vibrant cities, scenic landscapes, and stunning coastlines.
          Enjoy unforgettable moments with these carefully curated honeymoon packages.
        </p>
      </header>

      {/* Packages Carousel */}
      <Carousel
        responsive={responsive}
        infinite
        autoPlay
        autoPlaySpeed={4000}
        keyBoardControl
        containerClass="carousel-container mb-16"
        itemClass="carousel-item-padding-40-px"
      >
        {spainHoneymoonPackages.map((pkg, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-lg m-4 overflow-hidden transform transition hover:scale-105"
          >
            <img
              src={pkg.image}
              alt={pkg.name}
              className="h-52 w-full object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                {pkg.name}
              </h2>
              <p className="text-gray-600 mt-2">{pkg.nights}</p>
              <p className="text-gray-700 mt-2">{pkg.includes}</p>
              <p className="mt-4 text-lg font-bold text-red-500">
                Starting at ₹{pkg.price}
              </p>
              <button className="mt-4 w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </Carousel>

      {/* Why Choose Spain Section */}
      <section className="mt-16 bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center mb-8">
          Why Choose Spain for Your Honeymoon?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-gray-50 shadow rounded-md hover:shadow-lg">
            <h3 className="text-xl font-bold mb-2 text-red-600">
              Romantic Getaways
            </h3>
            <p>
              Explore picturesque towns, tranquil beaches, and beautiful vineyards perfect for couples.
            </p>
          </div>
          <div className="p-6 bg-gray-50 shadow rounded-md hover:shadow-lg">
            <h3 className="text-xl font-bold mb-2 text-red-600">
              Culinary Delights
            </h3>
            <p>
              Indulge in mouth-watering Spanish tapas, fresh seafood, and world-class wines.
            </p>
          </div>
          <div className="p-6 bg-gray-50 shadow rounded-md hover:shadow-lg">
            <h3 className="text-xl font-bold mb-2 text-red-600">
              Cultural Wonders
            </h3>
            <p>
              Experience the rich history, art, and architecture, including the Sagrada Familia and Alhambra.
            </p>
          </div>
        </div>
      </section>

      {/* Tips for Travelers Section */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Travel Tips for Spain Honeymooners
        </h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>Best time to visit: Spring (April to June) and Fall (September to November).</li>
          <li>Learn a few Spanish phrases for smoother communication.</li>
          <li>Explore local markets for authentic souvenirs and experiences.</li>
          <li>Plan for some leisurely beach time on the Costa del Sol or Balearic Islands.</li>
        </ul>
      </section>
      <Phone/>
    </div>
    </>
  );
};

export default SpainHoneymoonPackages;
