import React from 'react';

const DestinationSection = () => {
  return (
    <section className="destination-components-0 w-full">
      <div className="relative w-full">
        <div className="relative">
          <a
            href="packages/yas-island"
            target="_blank"
            title="Yas Island Packages"
            className="destination-link block"
          >
            <div className=" pt-7 relative w-full h-[225px] overflow-hidden rounded-md">
              <div className="relative w-full h-full">
                <img
                  alt="Yas Island"
                  sizes="100vw"
                  srcSet="https://images.pickyourtrail.com/Yas_Web_Banner_0146260341.png?w=1152&h=225&format=auto&dpr=2&q=20 320w, 
                          https://images.pickyourtrail.com/Yas_Web_Banner_0146260341.png?w=1152&h=225&format=auto&dpr=2&q=20 420w, 
                          https://images.pickyourtrail.com/Yas_Web_Banner_0146260341.png?w=1152&h=225&format=auto&dpr=2&q=20 768w, 
                          https://images.pickyourtrail.com/Yas_Web_Banner_0146260341.png?w=1152&h=225&format=auto&dpr=2&q=20 1024w, 
                          https://images.pickyourtrail.com/Yas_Web_Banner_0146260341.png?w=1152&h=225&format=auto&dpr=2&q=20 1200w"
                  src="https://images.pickyourtrail.com/Yas_Web_Banner_0146260341.png?w=1152&h=225&format=auto&dpr=2&q=20"
                  className="absolute inset-0 w-full h-full object-cover rounded-3xl"
                  loading="lazy"
                />
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default DestinationSection;
