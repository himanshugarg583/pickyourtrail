// src/components/ViewPackages.js
import React from 'react';
import './ViewPackages.css'

const packages = [
  {
    title: '',
    video: 'https://pickyourtrail-video.gumlet.io/media/videos/home/two-coloumn-comp/dubai_shopping_desktop.mp4',
    link: '/',
  },
  {
    title: '',
    video: 'https://pickyourtrail-video.gumlet.io/media/videos/home/two-coloumn-comp/northern_lights_desktop.mp4',
    link: '/',
  },
];

const ViewPackages = () => {
  return (
    <section className="py-2 px-4 bg-gray-100">
      <h2 className="text-3xl font-bold text-left mb-5"></h2>
      <div className="flex flex-wrap gap-8">
        {packages.map((pkg, index) => (
          <a
            key={index}
            href={pkg.link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-[48%] lg:w-[45%] relative overflow-hidden rounded-lg shadow-lg"
          >
            <div className="video-container relative">
              <video
                className="w-full h-[300px] object-cover"
                src={pkg.video}
                autoPlay
                loop
                muted
                playsInline
              ></video>
              <div className="absolute  flex items-center justify-center">
                <h3 className="text-white text-xl font-semibold">{pkg.title}</h3>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default ViewPackages;
