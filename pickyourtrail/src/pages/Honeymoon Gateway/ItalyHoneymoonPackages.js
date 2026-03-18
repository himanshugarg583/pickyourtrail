import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { italyHoneymoonPackages } from "../../assets/Destination";
import Phone from "../Phone";

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
};

const ItalyHoneymoonPackages = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[70vh] flex items-center justify-center"
        style={{ backgroundImage: "url('/images/Italy/Italy.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="text-center text-white z-10">
          <h1 className="text-5xl font-bold mb-4">Romantic Italy Honeymoon</h1>
          <p className="text-lg mb-6">
            Wander through Venice, Florence, and Rome for an unforgettable honeymoon.
          </p>
          <a
            href="#packages"
            className="px-6 py-3 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700"
          >
            View Packages
          </a>
        </div>
      </section>

      {/* Package Carousel Section */}
      <section id="packages" className="p-8">
        <h2 className="text-4xl font-bold text-center text-red-600 mb-6">
          Honeymoon Packages in Italy
        </h2>
        <p className="text-center text-lg text-gray-700 mb-12">
          Indulge in luxurious experiences crafted to make your honeymoon unforgettable.
        </p>

        <Carousel
          responsive={responsive}
          infinite
          autoPlay
          autoPlaySpeed={4000}
          keyBoardControl
          containerClass="carousel-container mb-16"
          itemClass="carousel-item-padding-40-px"
        >
          {italyHoneymoonPackages.map((pkg, index) => (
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
      </section>

      {/* Romantic Experiences Section */}
      <section className="mt-16 bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center mb-8">
          Romantic Experiences in Italy
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-gray-50 shadow rounded-md hover:shadow-lg">
            <h3 className="text-xl font-bold mb-2 text-red-600">
              Gondola Rides in Venice
            </h3>
            <p>
              Drift through Venice's enchanting canals on a private gondola ride.
            </p>
          </div>
          <div className="p-6 bg-gray-50 shadow rounded-md hover:shadow-lg">
            <h3 className="text-xl font-bold mb-2 text-red-600">
              Tuscan Wine Tours
            </h3>
            <p>
              Sip fine wines and savor the romance of Italy's picturesque countryside.
            </p>
          </div>
          <div className="p-6 bg-gray-50 shadow rounded-md hover:shadow-lg">
            <h3 className="text-xl font-bold mb-2 text-red-600">
              Sunset Views at Amalfi
            </h3>
            <p>
              Witness breathtaking sunsets over the stunning Amalfi coastline.
            </p>
          </div>
        </div>
      </section>

      {/* Travel Tips Section */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Travel Tips for Italy Honeymooners
        </h2>
        <ul className="list-disc list-inside text-gray-700 px-8">
          <li>Best time to visit: Spring (April to June) and Fall (September to November).</li>
          <li>Carry comfortable walking shoes for exploring cobblestone streets.</li>
          <li>Pre-book romantic experiences like gondola rides to avoid queues.</li>
          <li>Plan a visit to less touristy towns for intimate experiences.</li>
        </ul>
      </section>
      <Phone/>
    </div>
  );
};

export default ItalyHoneymoonPackages;
