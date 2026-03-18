import React, { useState } from 'react';

const ExploreAllPackages = () => {
  const [filter, setFilter] = useState('packages');

  const handleFilterChange = (type) => {
    setFilter(type);
  };

  return (
    <section className="py-16 m-5">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-2xl font-bold text-gray-800 text-left">EXPLORE ALL PACKAGES</h2>
      </div>

      {/* Filter Row */}
      <div className="flex justify-start space-x-6 mb-8">
        <div
          className={`cursor-pointer min-w-max py-2 px-5 rounded-full bg-white border border-[#F1DDC6] text-black font-normal font-semibold shadow-none hover:bg-black hover:text-white`}
          onClick={() => handleFilterChange('packages')}
        >
          Packages
        </div>
        <div
          className={`cursor-pointer min-w-max py-2 px-5 rounded-full bg-white border border-[#F1DDC6] text-black font-normal font-semibold shadow-none hover:bg-black hover:text-white `}
          onClick={() => handleFilterChange('destinations')}
        >
          Destinations
        </div>
        <div
          className={`cursor-pointer min-w-max py-2 px-5 rounded-full bg-white border border-[#F1DDC6] text-black font-normal font-semibold shadow-none hover:bg-black hover:text-white `}
          onClick={() => handleFilterChange('things-to-do')}
        >
          Things to do
        </div>
        <div
          className={`cursor-pointer min-w-max py-2 px-5 rounded-full bg-white border border-[#F1DDC6] text-black font-normal font-semibold shadow-none hover:bg-black hover:text-white `}
          onClick={() => handleFilterChange('places-to-visit')}
        >
          Places to visit
        </div>
      </div>

      {/* Packages or Destinations List */}
      {filter === 'packages' && (
        <div className="w-full grid grid-cols-5 gap-4 pt-6 pb-8 overflow-x-auto scrollbar-none">
          <PackageCard title="Maldives Packages" link="/packages/maldives" />
          <PackageCard title="Bali Packages" link="/packages/bali" />
          <PackageCard title="Thailand Packages" link="/packages/thailand" />
          <PackageCard title="Dubai Packages" link="/packages/dubai" />
          <PackageCard title="Singapore Packages" link="/packages/singapore" />
          <PackageCard title="Australia Packages" link="/packages/australia" />
          <PackageCard title="Vietnam Packages" link="/packages/vietnam" />
          <PackageCard title="Sri Lanka Packages" link="/packages/sri-lanka" />
          <PackageCard title="Europe Packages" link="/packages/europe" />
          <PackageCard title="Malaysia Packages" link="/packages/malaysia" />
          <PackageCard title="Japan Packages" link="/packages/japan" />
          <PackageCard title="Mauritius Packages" link="/packages/mauritius" />
          <PackageCard title="Greece Packages" link="/packages/greece" />
          <PackageCard title="Turkey Packages" link="/packages/turkey" />
          <PackageCard title="Italy Packages" link="/packages/italy" />
          <PackageCard title="France Packages" link="/packages/france" />
          <PackageCard title="Switzerland Packages" link="/packages/switzerland" />
          <PackageCard title="Spain Packages" link="/packages/spain" />
          <PackageCard title="Portugal Packages" link="/packages/portugal" />
          <PackageCard title="United Kingdom Packages" link="/packages/united-kingdom" />
          <PackageCard title="Iceland Packages" link="/packages/iceland" />
          <PackageCard title="Netherlands Packages" link="/packages/netherlands" />
          <PackageCard title="Germany Packages" link="/packages/germany" />
          <PackageCard title="Croatia Packages" link="/packages/croatia" />
          <PackageCard title="Czech Republic Packages" link="/packages/czech-republic" />
          <PackageCard title="Austria Packages" link="/packages/austria" />
          <PackageCard title="Belgium Packages" link="/packages/belgium" />
          <PackageCard title="South Africa Packages" link="/packages/south-africa" />
        </div>
      )}

      {filter === 'destinations' && (
        <div className="w-full grid grid-cols-5 gap-4 pt-6 pb-8 overflow-x-auto scrollbar-none">
          <DestinationCard title="Bali Attractions" link="/attractions/bali" />
          <DestinationCard title="Bangkok Attractions" link="/attractions/bangkok" />
          <DestinationCard title="Phuket Attractions" link="/attractions/phuket" />
          <DestinationCard title="Pattaya Attractions" link="/attractions/pattaya" />
          <DestinationCard title="Krabi Attractions" link="/attractions/krabi" />
          <DestinationCard title="Koh Samui Attractions" link="/attractions/koh-samui" />
          <DestinationCard title="Chiang Mai Attractions" link="/attractions/chiang-mai" />
          <DestinationCard title="Dubai Attractions" link="/attractions/dubai" />
          <DestinationCard title="Sri Lanka Attractions" link="/attractions/sri-lanka" />
          <DestinationCard title="Vietnam Attractions" link="/attractions/vietnam" />
          <DestinationCard title="Singapore Attractions" link="/attractions/singapore" />
          <DestinationCard title="Switzerland Attractions" link="/attractions/switzerland" />
          <DestinationCard title="Italy Attractions" link="/attractions/italy" />
          <DestinationCard title="Australia Attractions" link="/attractions/australia" />
          <DestinationCard title="Japan Attractions" link="/attractions/japan" />
        </div>
      )}
      {filter === 'things-to-do' && (
        <div className="w-full grid grid-cols-5 gap-4 pt-6 pb-8 overflow-x-auto scrollbar-none">
          <ThingToDoCard title="Things to Do in Bali" link="/" />
          <ThingToDoCard title="Things to Do in Thailand" link="/" />
          <ThingToDoCard title="Things to Do in Maldives" link="/" />
          <ThingToDoCard title="Things to Do in Dubai" link="/" />
          <ThingToDoCard title="Things to Do in Singapore" link="/" />
          <ThingToDoCard title="Things to Do in Australia" link="/" />
          <ThingToDoCard title="Things to Do in Sri Lanka" link="/" />
          <ThingToDoCard title="Things to Do in Malaysia" link="/" />
          <ThingToDoCard title="Things to Do in Mauritius" link="/" />
          <ThingToDoCard title="Things to Do in Japan" link="/" />
          <ThingToDoCard title="Things to Do in Greece" link="/" />
          <ThingToDoCard title="Things to Do in Turkey" link="/" />
          <ThingToDoCard title="Things to Do in Iceland" link="/" />
          <ThingToDoCard title="Things to Do in Italy" link="/" />
          <ThingToDoCard title="Things to Do in Switzerland" link="/" />
          <ThingToDoCard title="Things to Do in Spain" link="/" />
          <ThingToDoCard title="Things to Do in Austria" link="/" />
          <ThingToDoCard title="Things to Do in South Africa" link="/" />
          <ThingToDoCard title="Things to Do in Germany" link="/" />
          <ThingToDoCard title="Things to Do in Croatia" link="/" />
        </div>
      )}
      {filter === 'places-to-visit' && (
        <div className="w-full grid grid-cols-5 gap-4 pt-6 pb-8 overflow-x-auto scrollbar-none">
          <PlaceToVisitCard title="Places to Visit in Bali" link="/" />
          <PlaceToVisitCard title="Places to Visit in Thailand" link="/" />
          <PlaceToVisitCard title="Places to Visit in Maldives" link="/" />
          <PlaceToVisitCard title="Places to Visit in Dubai" link="/" />
          <PlaceToVisitCard title="Places to Visit in Singapore " link="/" />
          <PlaceToVisitCard title="Places to Visit in Australia" link="/" />
          <PlaceToVisitCard title="Places to Visit in Sri Lanka" link="/" />
          <PlaceToVisitCard title="Places to Visit in Malaysia" link="/" />
          <PlaceToVisitCard title="Places to Visit in Mauritius" link="/" />
          <PlaceToVisitCard title="Places to Visit in Japan" link="/" />
          <PlaceToVisitCard title="Places to Visit in Greece" link="/" />
          <PlaceToVisitCard title="Places to Visit in Turkey" link="/" />
          <PlaceToVisitCard title="Places to Visit in Vietnam" link="/" />
          <PlaceToVisitCard title="Places to Visit in Italy" link="/" />
          <PlaceToVisitCard title="Places to Visit in Switzerland" link="/" />
          <PlaceToVisitCard title="Places to Visit in Paris" link="/" />
          <PlaceToVisitCard title="Places to Visit in Amsterdam" link="/" />
          <PlaceToVisitCard title="Places to Visit in South Africa" link="/" />
          <PlaceToVisitCard title="Places to Visit in Germany" link="/" />
          <PlaceToVisitCard title="Places to Visit in France" link="/" />
        </div>
      )}
    </section>
  );
};

const PackageCard = ({ title, link }) => {
  return (
    <a
      href={link}
      className="flex flex-col items-center min-w-[200px] min-h-[60px] max-h-max gap-2 border border-[#e8eaf3] rounded-xl p-1 bg-white cursor-pointer transition duration-300 ease-in-out hover:shadow-lg"
    >
      <span className="py-2 text-m font-medium text-gray-800">{title}</span>
    </a>
  );
};

const DestinationCard = ({ title, link }) => {
  return (
    <a
      href={link}
      className="flex flex-col items-center min-w-[200px] min-h-[60px] max-h-max  border border-[#e8eaf3] rounded-xl p-1 bg-white cursor-pointer transition duration-300 ease-in-out hover:shadow-lg"
    >
      <span className="py-2 text-m font-medium text-gray-800">{title}</span>
      <span className="text-sm text-gray-500">180+ attractions</span>
    </a>
  );
};
const ThingToDoCard = ({ title, link }) => {
    return (
      <a
        href={link}
        className="flex flex-col items-center min-w-[200px] min-h-[60px] max-h-max gap-2 border border-[#e8eaf3] rounded-xl p-1 bg-white cursor-pointer transition duration-300 ease-in-out hover:shadow-lg"
      >
        <span className="py-2 text-m font-medium text-gray-800">{title}</span>
      </a>
    );
  };
  const PlaceToVisitCard= ({ title, link }) => {
    return (
      <a
        href={link}
        className="flex flex-col items-center min-w-[200px] min-h-[60px] max-h-max gap-2 border border-[#e8eaf3] rounded-xl p-1 bg-white cursor-pointer transition duration-300 ease-in-out hover:shadow-lg"
      >
        <span className="py-2 text-m font-medium text-gray-800">{title}</span>
      </a>
    );
  };



export default ExploreAllPackages;
