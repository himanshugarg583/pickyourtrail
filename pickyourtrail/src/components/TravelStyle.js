import React from 'react';

const ChooseTravelStyle = () => {
  const travelStyles = [
    {
      id: 'honeymoon',
      image:
        'https://images.pickyourtrail.com/Australia_a4d2d72f9c.png?w=162&h=215&format=auto&dpr=2&q=20',
      alt: 'Honeymoon',
      link: 'packages/honeymoon-tour-packages',
    },
    {
      id: 'family',
      image:
        'https://images.pickyourtrail.com/littleones_4ad503eb03.png?w=162&h=215&format=auto&dpr=2&q=20',
      alt: 'Family',
      link: 'packages/family-tour-packages',
    },
    {
      id: 'beach',
      image:
        'https://images.pickyourtrail.com/beach_8eddedb6e3.png?w=162&h=215&format=auto&dpr=2&q=20',
      alt: 'Beach',
      link: 'packages/beach-tour-packages',
    },
    {
      id: 'adventure',
      image:
        'https://images.pickyourtrail.com/adventure_14741845c1.png?w=162&h=215&format=auto&dpr=2&q=20',
      alt: 'Adventure',
      link: 'packages/adventure-tour-packages',
    },
  ];

  return (
    <section className="py-10 bg-gray-100">
      <div
        className="container mx-auto px-6 py-12 bg-cover bg-center rounded-xl"
        style={{
          backgroundImage:
            'url("https://images.pickyourtrail.com/bg1_4b37cb72e0.png")', // Replace with the desired background image URL
        }}
      >
        <div className="flex flex-col text-center mb-6">
          <span className="text-xl font-semibold text-white">CHOOSE YOUR</span>
          <span className="text-2xl font-bold text-yellow-400">
            Travel Style
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          {travelStyles.map((style) => (
            <div key={style.id} className="flex flex-col items-center w-40">
              <a
                href={style.link}
                className="bg-transparent rounded-lg overflow-hidden"
                style={{ textDecoration: 'none' }}
              >
                <div className="w-full h-full relative">
                  <img
                    src={style.image}
                    alt={style.alt}
                    className="object-cover w-full h-full rounded-lg"
                  />
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChooseTravelStyle;
