// src/components/Deals.js
import React from 'react';

const deals = [
  {
    title: '',
    image: 'https://images.pickyourtrail.com/desktop_1_e6b78a41e9.png?w=564&h=410&format=auto&dpr=2&q=20', // Replace with actual image URL
    alt: '',
  },
  {
    title: '',
    image: 'https://images.pickyourtrail.com/desktop_2_57fcea309a.png?w=564&h=410&format=auto&dpr=2&q=20', // Replace with actual image URL
    alt: 'Mountain Deals',
  },
];

const Deals = () => {
  return (
    <section className="py-16 px-4 bg-gray-100">
      <h2 className></h2>
      <div className="flex flex-col md:flex-row gap-8">
        {deals.map((deal, index) => (
          <div key={index} className="flex-1 relative shadow-lg rounded-lg overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src={deal.image}
              alt={deal.alt}
            />
            <div className>
              <h3 className="text-xl font-semibold text-gray-800">{deal.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Deals;
