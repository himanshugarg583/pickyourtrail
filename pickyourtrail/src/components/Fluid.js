import React from 'react';

const FluidSection = () => {
  return (
    <section className="relative w-full h-[410px] overflow-hidden">
      <div className="absolute inset-0">
        <div className="relative w-full h-full">
          <img
            alt="Fluid Section Image"
            srcSet="https://images.pickyourtrail.com/home_desktop_306_f7109c0642.png?w=1152&h=303&format=auto&dpr=2&q=20 320w, 
                    https://images.pickyourtrail.com/home_desktop_306_f7109c0642.png?w=1152&h=303&format=auto&dpr=2&q=20 420w, 
                    https://images.pickyourtrail.com/home_desktop_306_f7109c0642.png?w=1152&h=303&format=auto&dpr=2&q=20 768w, 
                    https://images.pickyourtrail.com/home_desktop_306_f7109c0642.png?w=1152&h=303&format=auto&dpr=2&q=20 1024w, 
                    https://images.pickyourtrail.com/home_desktop_306_f7109c0642.png?w=1152&h=303&format=auto&dpr=2&q=20 1200w"
            src="https://images.pickyourtrail.com/home_desktop_306_f7109c0642.png?w=1152&h=303&format=auto&dpr=2&q=20"
            className="absolute inset-0 w-full h-full object-cover rounded-3xl"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default FluidSection;
