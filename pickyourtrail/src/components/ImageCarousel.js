import React from "react";
import { motion } from "framer-motion";


export default function ImageCarousel() {
  return (
    <div className="h-[100vh]">
    <div className="absolute  top-0 left-0 w-full h-full bg-cover bg-center animate-carousel-1 bg-fixed">
        <div className="overlay absolute top-0 left-0 w-full h-full z-[-1] opacity-40"></div>
        
      </div>
      </div>
  );
}
