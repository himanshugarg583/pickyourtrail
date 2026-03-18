import React from 'react';

const ExploreEurope = () => {
  const destinations = [
    { name: 'Austria', img: 'https://images.pickyourtrail.com/austria_min_3bcfd0c970.png', link: '/' },
    { name: 'Finland', img: 'https://images.pickyourtrail.com/finland_min_6b2b83ba7b.png', link: '/' },
    { name: 'Norway', img: 'https://images.pickyourtrail.com/norway_min_b6c1dbb1da.png', link: '/' },
    { name: 'Italy', img: 'https://images.pickyourtrail.com/italy_min_6b0dbc2ad0.png', link: '/' },
    { name: 'Switzerland', img: 'https://images.pickyourtrail.com/switzerland_min_523a70365c.png', link: '/' },
    { name: 'France', img: 'https://images.pickyourtrail.com/france_min_3510647d1e.png', link: '/' },
    { name: 'United Kingdom', img: 'https://images.pickyourtrail.com/uk_min_32ffe790a9.png', link: '/' },
    { name: 'Turkey', img: 'https://images.pickyourtrail.com/turkey_min_2529e81509.png', link: '/' },
    { name: 'Spain', img: 'https://images.pickyourtrail.com/spain_min_b811280a6a.png', link: '/' },
  ];

  return (
    <div className="py-8 bg-gray-100">
      <div className="text-center mb-6">
        <span className="text-2xl font-bold text-gray-800">EXPLORE EUROPE</span>
      </div>
      <div className="flex flex-wrap justify-center gap-6">
        {destinations.map((destination, index) => (
          <a
            key={index}
            href={destination.link}
            className="flex flex-col items-center text-center hover:scale-105 transition-transform duration-200"
          >
            <img
              src={destination.img}
              alt={`Explore ${destination.name}`}
              className="w-24 h-24 rounded-full object-cover mb-2"
            />
            <span className="text-lg font-medium text-gray-700">{destination.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ExploreEurope;
