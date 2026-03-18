import React from 'react';

const visaFreeDestinations = [
  {
    name: 'Australia',
    price: '₹62,500',
    imgSrc: 'https://images.pickyourtrail.com/Australia_min_1_aae06c0674.png?w=370&h=190&format=auto&dpr=2&q=20',
    link: '/customize/mus'
  },
  {
    name: 'France',
    price: '₹48,750',
    imgSrc: 'https://images.pickyourtrail.com/france_min_2_c75ffee5bc.png?w=175&h=190&format=auto&dpr=2&q=20',
    link: '/customize/mly'
  },
  {
    name: 'Norway',
    price: '₹111,338',
    imgSrc: 'https://images.pickyourtrail.com/Group_4372_623c76f604.png?w=175&h=190&format=auto&dpr=2&q=20',
    link: '/customize/fji'
  },
  {
    name: 'Switzerland',
    price: '₹37,500',
    imgSrc: 'https://images.pickyourtrail.com/Group_4357_bac5f3a862.png?w=370&h=400&format=auto&dpr=2&q=20',
    link: '/customize/tha'
  },
  {
    name: 'Finland',
    price: '₹43,854',
    imgSrc: 'https://images.pickyourtrail.com/Group_4362_8be35a3417.png?w=370&h=190&format=auto&dpr=2&q=20',
    link: '/customize/sez'
  },
  {
    name: 'New Zealand',
    price: '₹25,330',
    imgSrc: 'https://images.pickyourtrail.com/Group_4365_a8b735fc33.png?w=370&h=190&format=auto&dpr=2&q=20',
    link: '/customize/sez'
  }
];

const VisaFreeDestinations = () => {
  return (
    <section className="px-6 py-12 mt-8 bg-[rgb(252,243,233)] rounded-lg">
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-3xl font-bold text-left text-gray-800">Explorations Far Away</h2>
        <h2 className="text-xl font-semibold text-left mb-8 text-gray-800">Ideal for 5-14 days trip</h2>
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
