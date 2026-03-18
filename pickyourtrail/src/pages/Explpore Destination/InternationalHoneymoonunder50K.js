import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Phone from "../Phone";
// import { packagesUnder50K } from "@/data/packageData";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
    slidesToSlide: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
    slidesToSlide: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};


export const packagesUnder50K = [
    {
      name: "Romantic Escape to Bali",
      rating: 4.5,
      roomTypes: "Private Villa, Beach Resort",
      nights: "4 Days / 3 Nights",
      tags: ["Honeymoon Special", "Budget Friendly", "Beach"],
      includes: "Accommodation, Candlelight Dinner, Airport Transfers, Sightseeing",
      price: 49000,
      image: "/images/Bali/bali1.jpg",
    },
    {
      name: "Serene Getaway to Maldives",
      rating: 4.7,
      roomTypes: "Beach Bungalow, Garden Villa",
      nights: "3 Days / 2 Nights",
      tags: ["Luxury on Budget", "Couple Special", "Scenic Views"],
      includes: "Accommodation, Speed Boat Transfer, Romantic Dinner",
      price: 48500,
      image: "/images/maldives.jpg",
    },
    {
      name: "Magical Langkawi Honeymoon",
      rating: 4.6,
      roomTypes: "Hillview Suite, Sea-Facing Rooms",
      nights: "5 Days / 4 Nights",
      tags: ["Nature Escape", "Island Adventure", "Affordable"],
      includes: "Accommodation, Island Hopping, Airport Transfers",
      price: 47500,
      image: "/images/langkawi.jpg",
    },
    {
      name: "Charming Pattaya & Bangkok",
      rating: 4.3,
      roomTypes: "Sea View Room, City Hotel",
      nights: "5 Days / 4 Nights",
      tags: ["Nightlife", "Shopping", "Honeymoon Experience"],
      includes: "Accommodation, City Tours, Floating Market Visit",
      price: 49500,
      image: "/images/thailand.jpg",
    },
    {
      name: "Romantic Escape to Sri Lanka",
      rating: 4.4,
      roomTypes: "Beachfront Villa, Deluxe Suite",
      nights: "4 Days / 3 Nights",
      tags: ["Scenic Beaches", "Private Tours", "Budget-Friendly"],
      includes: "Accommodation, City Tours, Airport Transfers",
      price: 49999,
      image: "/images/Sri Lanka/SriLanka.jpg",
    },
  ];
  

const InternationalHoneymoonUnder50K = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <header className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url('/images/Thailand.jpg')` }}>
        <div className="bg-black bg-opacity-50 h-full flex items-center justify-center">
          <h1 className="text-white text-4xl font-bold">International Packages Under 50K</h1>
        </div>
      </header>
      {/* Page Title */}
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-6">
        International Honeymoon Packages under 50K
      </h1>

      <p className="text-center text-lg text-gray-700 mb-12">
        Explore the most romantic destinations at an affordable budget. Find the
        perfect honeymoon package under 50,000 for you and your partner.
      </p>

      {/* Carousel Section */}
      <Carousel
        responsive={responsive}
        infinite={true}
        autoPlay={true}
        autoPlaySpeed={3000}
        keyBoardControl={true}
        containerClass="carousel-container"
        itemClass="carousel-item-padding-40-px"
      >
        {packagesUnder50K.map((pkg, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md m-4 overflow-hidden"
          >
            <img
              src={pkg.image}
              alt={pkg.name}
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="text-2xl font-semibold text-gray-800">
                {pkg.name}
              </h2>
              <p className="text-gray-600 mt-2">{pkg.nights}</p>
              <p className="text-gray-700 mt-2">{pkg.includes}</p>
              <p className="mt-4 text-lg font-bold text-blue-500">
                Starting at ₹{pkg.price}
              </p>
              <button className="mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </Carousel>

      {/* Featured Offers */}
      <section className="py-8">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          ✨ Featured Offers ✨
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
          <div className="bg-gradient-to-r from-blue-200 to-cyan-200 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold">Bali Romantic Getaway</h3>
            <p className="mt-2">4 Nights at ₹49,000 with Spa Treatment</p>
          </div>
          <div className="bg-gradient-to-r from-pink-200 to-orange-200 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold">Maldives Luxury Stay</h3>
            <p className="mt-2">5 Nights at ₹48,500 with Seaview Villa</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-10 bg-gray-50">
        <h2 className="text-center text-3xl font-bold mb-8">💼 Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-8">
          <div className="bg-white shadow-md rounded-lg p-4 text-center">
            <h3 className="font-semibold text-xl">Affordable Prices</h3>
            <p>Best packages curated within your budget.</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-4 text-center">
            <h3 className="font-semibold text-xl">24/7 Customer Support</h3>
            <p>Get assistance whenever you need it.</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-4 text-center">
            <h3 className="font-semibold text-xl">Expert Guidance</h3>
            <p>Itineraries planned by experienced professionals.</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-4 text-center">
            <h3 className="font-semibold text-xl">Verified Properties</h3>
            <p>Stay at verified resorts and hotels.</p>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-12 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-8">🌟 What Our Customers Say 🌟</h2>
        <div className="flex flex-col md:flex-row gap-8 px-6 justify-center">
          <div className="shadow-md bg-white p-6 rounded-lg max-w-md">
            <p className="text-lg italic">
              "The Bali package was amazing! Perfect arrangements and wonderful support from the
              team. Highly recommend!"
            </p>
            <span className="mt-4 block font-semibold">— Priya R.</span>
          </div>
          <div className="shadow-md bg-white p-6 rounded-lg max-w-md">
            <p className="text-lg italic">
              "Our honeymoon in Maldives was magical, all thanks to their excellent itinerary!"
            </p>
            <span className="mt-4 block font-semibold">— Ankit K.</span>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-10 bg-blue-50">
        <h2 className="text-center text-3xl font-bold mb-6">📧 Subscribe to Get Exclusive Offers</h2>
        <div className="flex justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 border rounded-l-lg w-1/3 focus:outline-none"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-800">
            Subscribe
          </button>
        </div>
      </section>
      <Phone/>
    </div>
  );
};

export default InternationalHoneymoonUnder50K;