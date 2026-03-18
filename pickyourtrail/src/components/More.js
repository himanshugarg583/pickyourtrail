import React from "react";

const MoreSection = () => {
  return (
    <section className="py-9 ">
      <div className="max-w-7xl mx-auto px-4">
        {/* <h2 className="text-3xl font-bold text-center mb-8"></h2> */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <a
            href="https://www.youtube.com/playlist?list=PLjTevh-UqRnlCUIBPL-kWOp8et8-g5IgN"
            target="_blank"
            rel="noopener noreferrer"
            title="Influencers"
            className="group"
          >
            <div className="relative overflow-hidden rounded-lg shadow-lg">
              <video
                src="/images/bali.mp4"
                preload="auto"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white text-lg font-semibold"></p>
              </div>
            </div>
          </a>

         {/* Customer Testimonials */}
          <a
            href="https://pickyourtrail.com/testimonials"
            target="_blank"
            rel="noopener noreferrer"
            title="Customer Testimonials"
            className="group"
          >
            <div className="relative overflow-hidden rounded-lg shadow-lg">
              <video
                src="/images/tokyo.mp4"
                preload="auto"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white text-lg font-semibold">
                
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default MoreSection;
