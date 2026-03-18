import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules'; // Corrected imports
import './UniqueExperiences.css';

const UniqueExperiences = () => {
  const destinations = [
    {
      id: 'aze',
      image: 'https://images.pickyourtrail.com/Azerbaijan_d041ec4a7a.png?w=220&h=180&format=auto&dpr=2&q=20',
      alt: 'Azerbaijan',
    },
    {
      id: 'aus',
      image: 'https://images.pickyourtrail.com/Australia_min_6e33aedecb.png?w=220&h=180&format=auto&dpr=2&q=20',
      alt: 'Australia',
    },
    {
      id: 'nz',
      image: 'https://images.pickyourtrail.com/New_Zealand_min_bd852c07d1.png?w=220&h=180&format=auto&dpr=2&q=20',
      alt: 'New Zealand',
    },
    {
      id: 'sin',
      image: 'https://images.pickyourtrail.com/Singapore_min_ada0e43a1e.png?w=220&h=180&format=auto&dpr=2&q=20',
      alt: 'Singapore',
    },
    {
      id: 'vnm',
      image: 'https://images.pickyourtrail.com/Vietnam_min_9b4fb245d7.png?w=220&h=180&format=auto&dpr=2&q=20',
      alt: 'Vietnam',
    },
    {
      id: 'lka',
      image: 'https://images.pickyourtrail.com/Srilanka_b19e12c144.png?w=220&h=180&format=auto&dpr=2&q=20',
      alt: 'Sri Lanka',
    },
  ];

  return (
    <section className="py-10 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          FOR UNIQUE EXPERIENCES
        </h2>
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={3}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className="py-4"
        >
          {destinations.map((destination) => (
            <SwiperSlide key={destination.id}>
              <div className="w-full h-44 rounded-lg overflow-hidden shadow-md bg-white">
                <a href={`customize/${destination.id}`}>
                  <img
                    src={destination.image}
                    alt={destination.alt}
                    className="w-full h-full object-cover"
                  />
                </a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default UniqueExperiences;
