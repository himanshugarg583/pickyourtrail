import React from 'react';

const Guide= [
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/Maldives_983115fb85.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/Singapore_167755140c.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/Bali_7d4563c2fe.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/Thailand_1_6e32f8f81f.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/srilanka_fec440e7db.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/Australia_6dc0dbbb55.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/japan_d0f6899431.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/United_Kingdom_7853afcf06.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/newxealand_0941808da9.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/Turkey_5004a28978.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/saudi_arabia_3072963101.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/Greece_4df438d762.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/Maritius_2fb05058db.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
  {
    name: '',
    imgSrc: 'https://images.pickyourtrail.com/Seychelles_4d0e3564e1.png?w=220&h=180&format=auto&dpr=2&q=20',
    link: '/'
  },
];

const Guides = () => {
  return (
    <section className="px-6 py-5 ">    
      <div className="max-w-screen-xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="text-2xl font-semibold text-gray-800">Destination Guides</div>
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
            {Guide.map((destination, index) => (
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

export default Guides;