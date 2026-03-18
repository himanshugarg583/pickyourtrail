import React from "react";
import "./Award.css"; // Import external CSS for animation

const AwardSection = () => {
  return (
    <div
      className="sticky top-0 z-[9999] w-full relative bg-gradient-to-r from-[#111827] via-[#3c4e72] to-[#091631] overflow-hidden flex items-center justify-center gap-2 p-1 md:p-2"
    >
      {/* Trophy Icon */}
      <div className="flex items-center space-x-2">
        <img
          src="https://oceanjar-new.s3.ap-south-1.amazonaws.com/images/web_app/trophy.png"
          alt="Award Trophy"
          width={28}
          height={28}
          className="w-7 h-7"
        />
        <span className="text-white font-medium text-sm md:text-base">
          LATEST: HolidayWaale won <strong>India's Best International Holiday Brand!</strong>
        </span>
      </div>

      {/* Flare Icon with Animation */}
      <img
        src="https://oceanjar-new.s3.ap-south-1.amazonaws.com/images/web_app/flare+1.png"
        alt="Flare"
        width={94}
        height={52}
        className="absolute top-0 w-[169px] h-[68px] animation-flare"
      />
      
    </div>
  );
};

export default AwardSection;
