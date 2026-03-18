import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

const Section = () => {
  const testimonials = [
    {
      name: 'Anupama',
      videoSrc: 'https://pickyourtrail-video.gumlet.io/media/videos/testimonials/v2/anupama-mauritius.mp4',
      thumbnail: 'https://pickyourtrail-video.gumlet.io/media/videos/testimonials/v2/anupama-mauritius.mp4?duration=3&time=1',
    },
    {
      name: 'Amyra Dastur',
      videoSrc: 'https://pickyourtrail-video.gumlet.io/media/videos/testimonials/v2/amyra-dastur-dubai.mp4',
      thumbnail: 'https://pickyourtrail-video.gumlet.io/media/videos/testimonials/v2/amyra-dastur-dubai.mp4?duration=3&time=1',
    },
    {
      name: 'Divya Bharathi',
      videoSrc: 'https://pickyourtrail-video.gumlet.io/media/videos/testimonials/v2/divya-bharathi-maldives.mp4',
      thumbnail: 'https://pickyourtrail-video.gumlet.io/media/videos/testimonials/v2/divya-bharathi-maldives.mp4?duration=3&time=1',
    },
    {
      name: 'Megha Akash',
      videoSrc: 'https://pickyourtrail-video.gumlet.io/media/videos/testimonials/v2/megha-akash-maldives.mp4',
      thumbnail: 'https://pickyourtrail-video.gumlet.io/media/videos/testimonials/v2/megha-akash-maldives.mp4?duration=3&time=1',
    },
  ];

  return (
    <div className="testimonial-section py-10 px-5 bg-gray-100">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold">Wall of Love</h2>
        <p className="text-lg text-gray-600">
          Loved by travellers &amp; industry partners across the world
        </p>
      </div>
      <div className="flex justify-center items-center mb-8">
        <img
          src="https://images.pickyourtrail.com/images/google_Fb_iconpng?dpr=2&q=20"
          alt="Social Media Icon"
          className="w-20 h-auto mr-4"
        />
        <div>
          <div className="flex items-center">
            <span className="text-2xl font-semibold">4.6/5</span>
            <svg className="ml-2 text-yellow-500" width="1em" height="1em" viewBox="0 0 16 16">
              <path d="M7.107 1.909a1 1 0 011.786 0l1.528 3.027 3.364.475a1 1 0 01.543 1.72l-2.413 2.26.587 3.288a1 1 0 01-1.434 1.069L8 12.204l-3.068 1.544a1 1 0 01-1.434-1.07l.587-3.288-2.413-2.258a1 1 0 01.543-1.72l3.364-.476L7.107 1.91z"></path>
            </svg>
          </div>
          <p className="text-gray-500">7400+ reviews</p>
        </div>
      </div>
      <Swiper spaceBetween={16} slidesPerView="auto">
        {testimonials.map((testimonial, index) => (
          <SwiperSlide key={index} style={{ width: '200px' }}>
            <div className="testimonial-card bg-white shadow-md rounded-md overflow-hidden">
              <div className="relative" style={{ height: '460px', width: '100%' }}>
                <video
                  src={testimonial.videoSrc}
                  autoPlay
                  loop
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover"
                ></video>
              </div>
             
            </div>
            <div className="p-4 text-center">
                <span className="text-lg font-medium">{testimonial.name}</span>
              </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Section;
