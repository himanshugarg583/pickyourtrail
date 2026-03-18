import React from 'react';

const oceaniaDestinations = [
  {
    name: 'Australia',
    imgSrc: 'https://images.pickyourtrail.com/Australia_min_6e33aedecb.png?w=220&h=180&format=auto',
    link: '/customize/aus'
  },
  {
    name: 'New Zealand',
    imgSrc: 'https://images.pickyourtrail.com/New_Zealand_min_bd852c07d1.png?w=220&h=180&format=auto',
    link: '/customize/nz'
  },
  {
    name: 'Fiji',
    imgSrc: 'https://images.pickyourtrail.com/Fiji_min_29b4d2cab2.png?w=220&h=180&format=auto',
    link: '/customize/fji'
  },
  {
    name: 'Queensland',
    imgSrc: 'https://images.pickyourtrail.com/Queensland_min_ce7a2f8151.png?w=220&h=180&format=auto',
    link: '/customize/aus'
  },
  {
    name: 'Melbourne',
    imgSrc: 'https://images.pickyourtrail.com/Melbourne_min_14a36a4977.png?w=220&h=180&format=auto',
    link: '/customize/aus'
  },
  {
    name: 'Perth',
    imgSrc: 'https://images.pickyourtrail.com/Perth_min_b93bc5ba71.png?w=220&h=180&format=auto',
    link: '/customize/aus'
  },
  {
    name: 'Sydney',
    imgSrc: 'https://images.pickyourtrail.com/Sydney_min_35bd5d6987.png?w=220&h=180&format=auto',
    link: '/customize/aus'
  }
];

const OceaniaSection = () => {
  return (
    <section className="px-6 py-10 ">    
      <div className="max-w-screen-xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="text-3xl font-semibold text-gray-800">Oceania</div>
          <div className="flex space-x-4">
            <button className="swiper-nav-prev">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M11.2055 1.39412C11.5031 1.72885 11.5031 2.27157 11.2055 2.6063L6.41093 8.00021L11.2055 13.3941C11.5031 13.7289 11.5031 14.2716 11.2055 14.6063C10.908 14.941 10.4256 14.941 10.128 14.6063L4.79469 8.6063C4.49715 8.27156 4.49715 7.72885 4.79469 7.39412L10.128 1.39412C10.4256 1.05938 10.908 1.05938 11.2055 1.39412Z" fill="#754513"></path>
              </svg>
            </button>
            <button className="swiper-nav-next">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M4.79448 14.6059C4.49694 14.2711 4.49694 13.7284 4.79448 13.3937L9.58907 7.99979L4.79448 2.60588C4.49694 2.27115 4.49694 1.72844 4.79448 1.3937C5.09202 1.05896 5.57444 1.05896 5.87198 1.3937L11.2053 7.3937C11.5029 7.72844 11.5029 8.27115 11.2053 8.60588L5.87198 14.6059C5.57444 14.9406 5.09202 14.9406 4.79448 14.6059Z" fill="#754513"></path>
              </svg>
            </button>
          </div>
        </div>
        <div className="swiper swiper-initialized swiper-horizontal swiper-css-mode">
          <div className="swiper-wrapper flex gap-6">
            {oceaniaDestinations.map((destination, index) => (
              <div key={index} className="swiper-slide wideCard">
                <a href={destination.link} className="block overflow-hidden rounded-lg">
                  <div className="relative">
                    <img
                      src={destination.imgSrc}
                      alt={destination.name}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <span className="text-xl font-semibold text-gray-800">{destination.name}</span>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OceaniaSection;

