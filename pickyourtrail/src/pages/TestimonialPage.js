import React from "react";
import { FaQuoteLeft, FaQuoteRight, FaStar } from "react-icons/fa";
import './Testimonialpage.css'


const testimonials = [
  {
    name: "Vansh",
    title: "Travel Blogger",
    feedback:
      "HolidayWaale made my dream vacation come true! The process was seamless, and the destinations.",
    image: "./images/person1.jpg", // Small Avatar Image
    backgroundImage: "./images/taj-mahal.jpg", // Large Background Image
    rating: 5,
  },
  {
    name: "Sonu Sharma",
    title: "Adventure Seeker",
    feedback:
      "A fantastic experience! The packages were well-organized, and the support team was always available.",
    image: "./images/person2.jpg", // Small Avatar Image
    backgroundImage: "./images/tower.jpg", // Large Background Image
    rating: 4,
  },
  {
    name: "Himanshu Garg",
    title: "Honeymoon Traveler",
    feedback:
      "Our honeymoon was unforgettable thanks to HolidayWaale. Every detail was perfect!",
    image: "./images/person3.jpg", // Small Avatar Image
    backgroundImage: "./images/egypt.jpg", // Large Background Image
    rating: 5,
  },
  // {
  //   name: "Himanshu Garg",
  //   title: "Honeymoon Traveler",
  //   feedback: "Our honeymoon was unforgettable thanks to HolidayWaale. Every detail was perfect!",
  //   image: "./images/person3.jpg",
  //   backgroundImage: "./images/egypt.jpg",
  //   rating: 5,
  // },
  // {
  //   name: "Sonu Sharma",
  //   title: "Adventure Seeker",
  //   feedback: "A fantastic experience! The packages were well-organized, and the support team was always available.",
  //   image: "./images/person2.jpg",
  //   backgroundImage: "./images/tower.jpg",
  //   rating: 4,
  // },
  // {
  //   name: "Vansh",
  //   title: "Travel Blogger",
  //   feedback: "HolidayWaale made my dream vacation come true! The process was seamless, and the destinations.",
  //   image: "./images/person1.jpg", // Small Avatar Image
  //   backgroundImage: "./images/taj-mahal.jpg", // Large Background Image
  //   rating: 5,
  // },
];

const TestimonialPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-indigo-100 to-indigo-200 text-white py-12 px-6">
      {/* Header Section */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-500 via-black to-yellow-200 bg-clip-text text-transparent animate-pulse">
          What Our Clients Say
        </h1>
        <p className="text-lg  text-gray-500">
          We value every journey and experience of our customers.
        </p>
      </header>

      {/* Testimonials Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-lg hover:shadow-2xl overflow-hidden transform hover:scale-105 transition-transform duration-300 relative flex flex-col"
            style={{
              backgroundImage: `url(${testimonial.backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              padding: '2rem',
            }}
          >
            {/* Image as Circular Avatar */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-white rounded-full p-1 border-4 border-blue-600 z-10">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-20 h-20 rounded-full"
              />
            </div>

            {/* Content Section */}
            <div className="flex-grow pt-16 px-6 pb-6 bg-white bg-opacity-70 backdrop-blur-sm rounded-lg  "
            style={{
              borderWidth: "3px",
              borderStyle: "solid",
              borderLeft: " 2px solid #2563eb",
              borderRight: "2px solid #2563eb",
             }}
            >
              {/* Reviewer Info */}
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-blue-600">{testimonial.name}</h3>
                <p className="text-sm text-gray-900">{testimonial.title}</p>
              </div>

              {/* Feedback Section */}
              <div className="relative text-gray-900 my-6">
                <FaQuoteLeft className="absolute -top-4 left-0 text-blue-600 text-2xl" />
                <p className="px-6 text-center text-gray-800">{testimonial.feedback}</p>
                <FaQuoteRight className="absolute -bottom-4 right-0 text-blue-600 text-2xl" />
              </div>

              {/* Rating Section */}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2  mt-6 rounded-[45px] bg-blue-600 py-2 space-x-2">
               <div className="flex items-center justify-center w-[130px]">

                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`${
                      i < Math.floor(testimonial.rating)
                        ? "text-white"
                        : "text-gray-500"
                    }`}
                  />
                ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-12">
        <h2 className="text-2xl font-bold  text-gray-500 mb-4">
          Ready to share your experience with HolidayWaale?
        </h2>
        <button className="bg-green-500 text-white rounded-lg px-6 py-3 font-semibold  hover:scale-105 transition-all">
          Leave Your Feedback
        </button>
      </div>
    </div>
  );
};

export default TestimonialPage;
