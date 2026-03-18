// src/components/TrendingOffers.js
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './TrendingOffer.css'; // Assuming you'll create a separate CSS for this section

const offers = [
  {
    name: '',
    url: '',
    image: 'https://images.pickyourtrail.com/1_min_cc1459a27e.png?w=214&h=290&format=auto&dpr=2&q=20', // Replace with actual image URL
  },
  {
    name: '',
    url: 'themed-media-cards-/packages/romantic-bali-getaway-ubud-kuta-timeless-adventures',
    image: 'https://images.pickyourtrail.com/3_min_1150b2c2c5.png?w=214&h=290&format=auto&dpr=2&q=20', // Replace with actual image URL
  },
  {
    name: '',
    url: '',
    image: 'https://images.pickyourtrail.com/11_620946926d.png?w=214&h=290&format=auto&dpr=2&q=20', // Replace with actual image URL
  },
  {
    name: '',
    url: '',
    image: 'https://images.pickyourtrail.com/4_min_48a149d7fb.png?w=214&h=290&format=auto&dpr=2&q=20', // Replace with actual image URL
  },
  {
    name: '',
    url: '',
    image: 'https://images.pickyourtrail.com/6_min_fb352ed7fa.png?w=214&h=290&format=auto&dpr=2&q=20', // Replace with actual image URL
  },
  {
    name: '',
    url: '',
    image: 'https://images.pickyourtrail.com/12_3042f96401.png?w=214&h=290&format=auto&dpr=2&q=20', // Replace with actual image URL
  },
];

const TrendingOffers = () => {
  return (
    <section className="pt-1 px-4 bg-gray-100">
      <h2 className="text-2xl font-bold text-left mb-8">TRENDING OFFERS</h2>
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
          delay: 5000,  // Adjusted delay
          disableOnInteraction: false,  // Keeps autoplay active even after user interaction
        }}
        className="mySwiper"
      >
        {offers.map((offer, index) => (
          <SwiperSlide key={index}>
            <div className="max-w-sm w-full rounded-lg overflow-hidden relative shadow-lg bg-white">
              <img
                className="w-full  object-cover"
                src={offer.image}
                alt={offer.name}
              />
              <div className="p-4 absolute ">
                <h3 className="text-xl font-semibold text-white">{offer.name}</h3>
               
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default TrendingOffers;
