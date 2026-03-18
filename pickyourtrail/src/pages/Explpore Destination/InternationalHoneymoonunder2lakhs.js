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


export const honeymoonUnder2Lakh = [
    {
      name: "Bali Bliss Honeymoon",
      rating: 4.5,
      nights: "5 Days / 4 Nights",
      includes: "Accommodation, Private Transfers, Island Tour, Candlelight Dinner",
      price: 195000,
      image: "/images/Bali/bali1.jpg",
    },
    {
      name: "Maldives Romantic Escape",
      rating: 5,
      nights: "4 Days / 3 Nights",
      includes: "Beach Villa Stay, Speedboat Transfers, Meals, Snorkeling Session",
      price: 198000,
      image: "/images/maldives.jpg",
    },
    {
      name: "Thailand Honeymoon Special",
      rating: 4.2,
      nights: "6 Days / 5 Nights",
      includes: "Accommodation, Phi Phi Island Tour, Breakfast, Airport Transfers",
      price: 189000,
      image: "/images/Thailand.jpg",
    },
    {
      name: "Mauritius Romance Package",
      rating: 4.7,
      nights: "5 Days / 4 Nights",
      includes: "Resort Stay, Romantic Cruise, Sightseeing, Breakfast & Dinner",
      price: 199000,
      image: "/images/mauritius.jpg",
    },
    {
      name: "Dubai Dream Honeymoon",
      rating: 4.8,
      nights: "4 Days / 3 Nights",
      includes: "Luxury Hotel Stay, Desert Safari, Dinner Cruise, Transfers",
      price: 192000,
      image: "/images/Dubai/Dubai.jpg",
    },
    {
      name: "Sri Lanka Scenic Honeymoon",
      rating: 4.3,
      nights: "6 Days / 5 Nights",
      includes: "Hotel Stay, Tea Estate Visit, Beach Time, City Tour",
      price: 185000,
      image: "/images/Sri Lanka/SriLanka.jpg",
    },
    {
      name: "Singapore Romantic Gateway",
      rating: 4.6,
      nights: "5 Days / 4 Nights",
      includes: "Hotel Stay, Sentosa Island, Gardens by the Bay, Transfers",
      price: 197000,
      image: "/images/singapore.jpg",
    },
  ];
  
  

const InternationalHoneymoonunder2lakhs = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <header className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url('/images/Thailand.jpg')` }}>
        <div className="bg-black bg-opacity-50 h-full flex items-center justify-center">
          <h1 className="text-white text-4xl font-bold">International Packages Under 2Lakh</h1>
        </div>
      </header>
      {/* Page Title */}
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-6">
        International Honeymoon Packages under 2Lakh
      </h1>

      <p className="text-center text-lg text-gray-700 mb-12">
        Explore the most romantic destinations at an affordable budget. Find the
        perfect honeymoon package under 2Lakh for you and your partner.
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
        {honeymoonUnder2Lakh.map((pkg, index) => (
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
            <p className="mt-2">4 Nights at ₹199,000 with Spa Treatment</p>
          </div>
          <div className="bg-gradient-to-r from-pink-200 to-orange-200 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold">Maldives Luxury Stay</h3>
            <p className="mt-2">5 Nights at ₹198,500 with Seaview Villa</p>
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

export default InternationalHoneymoonunder2lakhs;