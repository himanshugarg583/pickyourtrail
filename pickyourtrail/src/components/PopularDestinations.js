// src/components/PopularDestinations.js
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
// Correct import for Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './PopularDestination.css';
const destinations = [
  {
    name: '',
    url: 'themed-media-cards-maldives-tour-packages/listing?arrivalAirportCode=$$$&arrivalAirportName=Outside%20India&date=2025-01-21&duration=4&from=BLR&nationality=IN&travellers=a2',
    image: 'https://images.pickyourtrail.com/Maldives_min_68eeb59ecf.png?w=220&h=180&format=auto&dpr=2&q=20', 
  },
  {
    name: '',
    url: 'themed-media-cards-customize/dxb',
    image: 'https://images.pickyourtrail.com/Dubai_min_37d495697d.png?w=220&h=180&format=auto&dpr=2&q=20',
  },
  {
    name: '',
    url: 'themed-media-cards-customize/eur',
    image: 'https://images.pickyourtrail.com/Europe_min_02633788f0.png?w=220&h=180&format=auto&dpr=2&q=20', 
  },
  {
    name: '',
    url: 'themed-media-cards-customize/tha',
    image: 'https://images.pickyourtrail.com/Thailand_min_5b98b41c89.png?w=220&h=180&format=auto&dpr=2&q=20', 
  },
  {
    name: '',
    url: 'themed-media-cards-customize/idn',
    image: 'https://images.pickyourtrail.com/Bali_min_3a66159b0d.png?w=220&h=180&format=auto&dpr=2&q=20', 
  },
];

const PopularDestinations = () => {
  return (
    <section className="py-16 px-4 bg-gray-100">
      <h2 className="text-2xl font-bold text-left mb-8">Popular Destinations</h2>
      <Swiper
        spaceBetween={20}  // Space between slides
        slidesPerView={1}  // Number of slides visible at once (adjust for responsiveness)
        breakpoints={{
          640: {
            slidesPerView: 2,  // 2 slides visible on small screens
          },
          768: {
            slidesPerView: 3,  // 3 slides visible on medium screens
          },
          1024: {
            slidesPerView: 4,  // 4 slides visible on large screens
          },
        }}
        loop={true}  // Infinite loop effect
        autoplay={{
          delay: 5000,  // Delay between automatic slide transitions
          disableOnInteraction: false,  // Keeps autoplay active even after user interaction
        }}
        className="mySwiper"
      >
        {destinations.map((destination, index) => (
          <SwiperSlide key={index}>
            <div className="max-w-sm w-full rounded-lg overflow-hidden relative shadow-lg bg-white">
              <img
                className="w-full h-48 object-cover"
                src={destination.image}
                alt={destination.name}
              />
              <div className="p-4 absolute top-0 pa">
                <h3 className="text-xl font-semibold text-white">{destination.name}</h3>
                {/* <a
                  href={destination.url}
                  className="inline-block mt-4 text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Packages
                </a> */}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default PopularDestinations;
