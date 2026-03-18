import React, { useEffect, useState } from "react";
import ImageCarousel from "../../components/ImageCarousel";
import DestinationCard from "../../assets/DestinationCard";
import "../../components/Herosection.css";
import {
  destinations,
  europeOceania,
  southEastAsia,
  europeanHolidays,
  middleEastVacations,
} from "../../assets/tourData";
import Phone from "../Phone";

export default function InternationalTour() {

 
    

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Carousel */}
      <ImageCarousel />

      <section className="px-8 py-6">
        <h1 className="text-3xl font-bold mb-4">Popular Destinations</h1>
        <div className="flex space-x-4 overflow-x-scroll scrollbar-hide">
          {destinations.map((dest) => (
            <DestinationCard key={dest.name} destination={dest} />
          ))}
        </div>
      </section>

      <section className="px-8 py-6">
        <h2 className="text-2xl font-bold mb-4">Europe & Oceania</h2>
        <div className="flex space-x-4 overflow-x-scroll scrollbar-hide">
          {europeOceania.map((dest) => (
            <DestinationCard key={dest.name} destination={dest} />
          ))}
        </div>
      </section>

      <section className="px-8 py-6">
        <h2 className="text-2xl font-bold mb-4">South East Asia</h2>
        <div className="flex space-x-4 overflow-x-scroll scrollbar-hide">
          {southEastAsia.map((dest) => (
            <DestinationCard key={dest.name} destination={dest} />
          ))}
        </div>
      </section>

      <section className="px-8 py-6">
        <h2 className="text-2xl font-bold mb-4">European Holidays</h2>
        <div className="flex space-x-4 overflow-x-scroll scrollbar-hide">
          {europeanHolidays.map((dest) => (
            <DestinationCard key={dest.name} destination={dest} />
          ))}
        </div>
      </section>

      <section className="px-8 py-6">
        <h2 className="text-2xl font-bold mb-4">Middle East Vacations</h2>
        <div className="flex space-x-4 overflow-x-scroll scrollbar-hide">
          {middleEastVacations.map((dest) => (
            <DestinationCard key={dest.name} destination={dest} />
          ))}
        </div>
      </section>
      {/* Call Us Sticky GIF */}
  <Phone/>
    </div>
  );
}
