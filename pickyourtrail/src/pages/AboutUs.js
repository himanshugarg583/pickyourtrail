import React from 'react';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <section
        className="relative h-[60vh] text-white"
        style={{
          backgroundImage: "url('/images/camera.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto px-6 py-16 text-center lg:text-left">
          <div className="lg:flex lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-extrabold sm:text-5xl">
                About <span className="text-yellow-300">HolidayWaale</span>
              </h1>
              <p className="mt-4 text-lg sm:mt-6 sm:text-xl">
                Your trusted travel partner for unforgettable journeys. Explore the world with our curated travel experiences and exceptional service.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Our Journey Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:flex lg:items-center">
          {/* Left Side Text */}
          <div className="lg:w-1/2 text-center lg:text-left space-y-6">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Our <span className="text-green-500">Journey</span>
            </h2>
            <p className="text-lg text-gray-700">
              Since our founding in 2012, Holiday Waale has been dedicated to making travel dreams come true. We started with a mission to offer personalized, high-quality travel experiences at competitive prices. Our journey began in Jodhpur with a small team of passionate travel enthusiasts. Thanks to our commitment to crafting tailor-made experiences, we quickly earned a loyal customer base. 
            </p>
            <p className="text-lg text-gray-700">
              Our success allowed us to expand our operations, opening new offices in Jaipur, Ahmedabad, and Bangalore, and we are still growing. Today, Holiday Waale offers a wide array of destinations, including Goa, Kerala, Himachal Pradesh, Uttarakhand, Sikkim, and Kashmir, as well as international hotspots like Thailand, Bali, and Dubai. Our comprehensive services include tour packages, itinerary planning, ticket booking, and visa assistance.
            </p>
            <p className="text-lg text-gray-700">
              With each step of our journey, we remain committed to providing exceptional service and creating unforgettable travel experiences for our clients.
            </p>
          </div>

          {/* Right Side Image */}
          <div className="lg:w-1/2 mt-10 lg:mt-0">
            <div className="relative w-full h-[500px] rounded-lg overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105">
              <img
                src="/images/journey.jpg"
                alt="Our Journey"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>


      {/* Why We Are Best Section */}
      <section id="why-we-are-best" className="py-16">
        <div className="container mx-auto px-6 lg:flex lg:items-center">
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-bold mt-2 mb-4">Why We Are Best?</h2>
            <p className="text-lg text-gray-600 mb-6">
              We pride ourselves on delivering exceptional travel experiences tailored to your preferences. From diverse destinations to thrilling adventures and expert-guided tours, we ensure every journey is unforgettable.
            </p>

            {/* Features */}
            {[
              {
                img: '/images/destination.png',
                title: 'Diverse Destinations',
                description:
                  'Explore breathtaking destinations across the globe, offering unique cultural, natural, and historical experiences.',
                imgSize: 'h-[5rem]',
              },
              {
                img: '/images/bus.png',
                title: 'Adventure Time',
                description:
                  'Embark on thrilling adventures that include hiking, rafting, and other exciting activities tailored for adventurers.',
                imgSize: 'h-[4rem]',
              },
              {
                img: '/images/Guide.png',
                title: 'Guided Tours',
                description:
                  'Enjoy expertly guided tours to ensure you don’t miss any highlights or hidden gems during your travels.',
                imgSize: 'h-[4rem]',
              },
            ].map(({ img, title, description, imgSize }, index) => (
              <div className="flex items-start mb-6" key={index}>
                <img src={img} alt={title} className={`w-16 ${imgSize} mr-4`} />
                <div>
                  <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
                  <p className="text-gray-600 mt-2">{description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Images Grid */}
          <div className="lg:w-1/2 lg:ml-10 mt-10 lg:mt-0">
            <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4">
              {['group.jpg', 'adv.jpg', 'boat.jpg', 'raft.jpg'].map((image, index) => (
                <div
                  key={index}
                  className="group h-48 overflow-hidden rounded-lg shadow-lg transition-all duration-300 ease-in-out transform"
                >
                  <img
                    src={`/images/${image}`}
                    alt={`Destination ${index + 1}`}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-[rgb(252,243,233)] py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid gap-8 md:grid-cols-3 sm:grid-cols-2">
            {[
              {
                icon: '🌍',
                title: 'Global Destinations',
                description:
                  'Explore a wide range of destinations tailored to your preferences, from serene beaches to vibrant cities.',
              },
              {
                icon: '✈️',
                title: 'Seamless Travel',
                description:
                  'Experience hassle-free planning and bookings with our expert team, ensuring smooth travel every time.',
              },
              {
                icon: '❤️',
                title: 'Customer Satisfaction',
                description:
                  'Your happiness is our priority, and we go the extra mile to ensure that your experience exceeds expectations.',
              },
            ].map(({ icon, title, description }, index) => (
              <div
                key={index}
                className="text-center bg-yellow-50 p-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex justify-center items-center w-16 h-16 bg-yellow-300 text-white rounded-full mx-auto mb-4 transition-all duration-300 transform hover:scale-110">
                  {icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{title}</h3>
                <p className="text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Testimonials Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">What Our Customers Say</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { text: 'Holidawaale made our honeymoon a dream come true! Every detail was perfect.', name: 'Sarah & Himanshu' },
              { text: 'The best travel agency! We loved the personalized service.', name: 'Sonu.' },
              { text: 'Highly recommend Holidawaale for their professional and friendly service!', name: 'Md Junaid.' },
            ].map(({ text, name }, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
                <p className="text-gray-600 italic">{`"${text}"`}</p>
                <h4 className="mt-4 text-lg font-semibold">{`- ${name}`}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-600 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4 text-white">Ready to Start Your Adventure?</h2>
          <p className="text-lg mb-6 text-white">
            Let Holidawaale take you on a journey you’ll never forget. Your next adventure is just a click away.
          </p>
          <Link to="/FAQpage"
            className="inline-block bg-green-500 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-green-600 transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
