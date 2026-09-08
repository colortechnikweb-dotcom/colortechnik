"use client";

import React from "react";

const services = [
  {
    title: "Residential Lighting",
    description: "Warm, elegant lighting solutions that bring comfort and style.",
    image: "/home-residential-bg.webp",
  },
  {
    title: "Commercial Lighting",
    description: "Smart and efficient lighting that enhances productivity.",
    image: "/home-commercial-new-bg.webp",
  },
  {
    title: "Industrial Lighting",
    description: "Robust high-performance lighting for maximum safety.",
    image: "/home-industrial-crane-generated.webp",
  },
  {
    title: "Landscape Lighting",
    description: "Creatively designed outdoor lighting that highlights nature.",
    image: "/home-landscape-new-bg.webp",
  },
  {
    title: "Facade Lighting",
    description: "Accentuate architecture with precision lighting that creates striking night-time impressions.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwmZ43xf4JA5Pc3UH5VH4J5lpjjsnOC8T_vi2ykzeRPS2ErTm67xfxauyqK1YZMeWrrUEjjdhKY7eFekcvTIIjutVKq78bNKwOjGVldY7bKRddDzB9uUOxeiUDSbdFuJZBjOXgHqMxu3p2vsuu-qHEDthBHjsJAjV6NSxNrluSDi564jbaCAB0Vxk4rWot4KnUY-FbYIPUAO7fMpJLtxP-z9xbXzckGcVJVEvVnuP4s75NbvATYGh5J3fxkhvWfYK3wegPQ0yF2tg",
  },
];

export default function MobileServiceCards() {
  return (
    <div className="w-full max-w-[360px] mx-auto py-8 flex flex-col gap-12 relative pb-24">
      {services.map((service, index) => (
        <div
          key={index}
          className="sticky w-full h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col justify-end transition-transform duration-300 ease-out"
          style={{ 
            top: `calc(15vh + ${index * 60}px)`,
          }}
        >
          {/* Full Size Background Image */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10"></div>
          </div>
          
          {/* Text Content */}
          <div className="relative p-6 w-full z-10">
            <h3 className="font-subheading-lg text-subheading-lg mb-2 text-white">
              {service.title}
            </h3>
            <p className="font-body-md text-white/70">
              {service.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
