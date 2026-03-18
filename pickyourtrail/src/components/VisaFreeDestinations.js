import React from 'react';

const visaFreeDestinations = [
  {
    name: 'Mauritius',
    price: '₹62,500',
    imgSrc: 'https://images.pickyourtrail.com/Frame_4541mauritius_83c71b9921.png?w=370&h=190&format=auto',
    link: '/customize/mus'
  },
  {
    name: 'Malaysia',
    price: '₹48,750',
    imgSrc: 'https://images.pickyourtrail.com/malaysia_1_280a758abd.png?w=175&h=190&format=auto',
    link: '/customize/mly'
  },
  {
    name: 'Fiji',
    price: '₹111,338',
    imgSrc: 'https://images.pickyourtrail.com/Frame_7kenya_685d64ceed.png?w=175&h=190&format=auto',
    link: '/customize/fji'
  },
  {
    name: 'Thailand',
    price: '₹37,500',
    imgSrc: 'https://images.pickyourtrail.com/phii1_7790915646.png?w=370&h=400&format=auto',
    link: '/customize/tha'
  },
  {
    name: 'Maldives',
    price: '₹43,854',
    imgSrc: 'https://images.pickyourtrail.com/GPK_1_f76a33ab60.jpg?w=370&h=190&format=auto',
    link: '/customize/sez'
  },
  {
    name: 'Seychelles',
    price: '₹25,330',
    imgSrc: 'https://images.pickyourtrail.com/seychelles_w_cap_2de2a579e8.png?w=370&h=190',
    link: '/customize/sez'
  }
];

const VisaFreeDestinations = () => {
  return (
    <section className="px-6 py-10 bg-[rgb(252,243,233)]">
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-3xl font-semibold text-left mb-8 text-gray-800">Visa Free Destinations</h2>
        <div className="grid grid-cols-3 gap-6">
          {/* First Column: 3 images, 2nd and 3rd in a row */}
          <div className="grid grid-rows-2 gap-6">
            {/* First Image */}
            <div className="relative group">
              <a href={visaFreeDestinations[0].link} className="block overflow-hidden rounded-lg">
                <div className="relative w-full h-48 transition-all duration-300 group-hover:scale-105">
                  <img
                    src={visaFreeDestinations[0].imgSrc}
                    alt={visaFreeDestinations[0].name}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center  text-white">
                    <div className="text-center">
                      <h3 className="text-xl font-semibold mb-2">{visaFreeDestinations[0].name}</h3>
                      <p className="text-lg font-semibold">{`From ${visaFreeDestinations[0].price}`}</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>

            {/* Second and Third Images in a Row */}
            <div className="grid grid-cols-2 gap-6">
              {visaFreeDestinations.slice(1, 3).map((destination, index) => (
                <div key={index} className="relative group">
                  <a href={destination.link} className="block overflow-hidden rounded-lg">
                    <div className="relative w-full h-48 transition-all duration-300 group-hover:scale-105">
                      <img
                        src={destination.imgSrc}
                        alt={destination.name}
                        className="object-cover w-full h-full"
                      />
                      <div className="absolute inset-0 flex items-center justify-center  text-white">
                        <div className="text-center">
                          <h3 className="text-xl font-semibold mb-2">{destination.name}</h3>
                          <p className="text-lg font-semibold">{`From ${destination.price}`}</p>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Second Column: 1 image */}
          <div className="grid grid-rows-1 gap-6">
            {visaFreeDestinations.slice(3, 4).map((destination, index) => (
              <div key={index} className="relative group">
                <a href={destination.link} className="block overflow-hidden rounded-lg">
                  <div className="relative w-full h-96 transition-all duration-300 group-hover:scale-105">
                    <img
                      src={destination.imgSrc}
                      alt={destination.name}
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 flex items-center justify-center  text-white">
                      <div className="text-center">
                        <h3 className="text-xl font-semibold mb-2">{destination.name}</h3>
                        <p className="text-lg font-semibold">{`From ${destination.price}`}</p>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Third Column: 2 images */}
          <div className="grid grid-rows-2 gap-6">
            {visaFreeDestinations.slice(4).map((destination, index) => (
              <div key={index} className="relative group">
                <a href={destination.link} className="block overflow-hidden rounded-lg">
                  <div className="relative w-full h-48 transition-all duration-300 group-hover:scale-105">
                    <img
                      src={destination.imgSrc}
                      alt={destination.name}
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 flex items-center justify-center  text-white">
                      <div className="text-center">
                        <h3 className="text-xl font-semibold mb-2">{destination.name}</h3>
                        <p className="text-lg font-semibold">{`From ${destination.price}`}</p>
                      </div>
                    </div>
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

export default VisaFreeDestinations;
