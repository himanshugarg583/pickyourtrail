import React from "react";

export default function DestinationCard({ destination }) {
  return (
    <div className="w-60 p-4 bg-white rounded-2xl shadow-lg my-3">
      <img
        src={destination.image}
        alt={destination.name}
        className="h-36 w-full object-cover rounded-lg"
      />
      <h2 className="mt-4 text-lg font-semibold">{destination.name}</h2>
    </div>
  );
}
