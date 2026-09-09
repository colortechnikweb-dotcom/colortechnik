"use client";

import React, { useState } from "react";

const capabilities = [
  {
    title: "Lighting Automation",
    description: "Intelligent lighting control systems for convenience, energy savings, and seamless automation.",
    image: "/services-automation.webp",
  },
  {
    title: "Customized Solutions",
    description: "Tailor-made lighting solutions crafted to meet your unique needs and specifications.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80",
    features: ["TAILOR-MADE", "UNIQUE SPECS", "PRECISION"]
  },
  {
    title: "Design",
    description: "End-to-end lighting design and engineering crafted to perfectly fit your architectural vision.",
    image: "/services-design.webp",
  },
  {
    title: "Installation",
    description: "Flawless execution and installation ensuring your lighting performs exactly as envisioned.",
    image: "/services-installation.webp",
  }
];

export default function MobileAdvancedCapabilities() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="w-full max-w-[360px] mx-auto py-8 flex flex-col gap-12 relative pb-24">
        {capabilities.map((cap, index) => (
          <div
            key={index}
            className="sticky w-full h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col justify-end transition-transform duration-300 ease-out"
            style={{ 
              top: `calc(15vh + ${index * 60}px)`,
            }}
          >
            {/* Full Size Background Image */}
            <div className="absolute inset-0 w-full h-full bg-[#111827]">
              <img
                src={cap.image}
                alt={cap.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/50 to-[#111827]/10"></div>
            </div>
            
            {/* Text Content */}
            <div className="relative p-8 w-full z-10 flex flex-col justify-end h-full">
              <div>
                <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-md">
                  {cap.title}
                </h3>
                <p className="text-sm text-white/90 drop-shadow-sm mb-6">
                  {cap.description}
                </p>
              </div>
              
              {cap.features ? (
                <ul className="space-y-3 text-xs font-bold tracking-wider text-white">
                  {cap.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary-fixed text-base drop-shadow-md">check_circle</span> 
                      <span className="drop-shadow-md">{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div>
                  <button onClick={() => setIsModalOpen(true)} className="px-6 py-3 bg-primary text-white rounded-full font-label-sm text-xs uppercase tracking-wider hover:bg-primary/90 transition-all shadow-lg">Start Project</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/60 backdrop-blur-sm">
          <div className="flex min-h-full items-center justify-center p-4 py-12">
            <div className="bg-surface p-8 rounded-lg architectural-shadow w-full max-w-3xl relative text-left">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-primary hover:text-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-3xl">close</span>
              </button>
              
              <h2 className="font-headline-md text-primary mb-8 uppercase tracking-widest text-center">Start Your Project</h2>
              
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); alert('Request submitted successfully!'); }}>
                <div className="space-y-2 text-left">
                  <label className="font-label-md text-label-md text-primary tracking-widest uppercase">Full Name</label>
                  <input className="w-full bg-[#F4F1EC] border-none border-b-2 border-outline-variant focus:border-secondary focus:ring-0 transition-all py-3 font-body-md" placeholder="Arjun Nambiar" type="text" required />
                </div>
                <div className="space-y-2 text-left">
                  <label className="font-label-md text-label-md text-primary tracking-widest uppercase">Email Address</label>
                  <input className="w-full bg-[#F4F1EC] border-none border-b-2 border-outline-variant focus:border-secondary focus:ring-0 transition-all py-3 font-body-md" placeholder="arjun@gmail.com" type="email" required />
                </div>
                <div className="pt-4">
                  <button className="w-full bg-primary text-on-primary py-5 rounded-full font-label-md text-label-md tracking-[0.2em] uppercase hover:bg-secondary transition-all duration-500 shadow-lg flex items-center justify-center gap-4 group" type="submit">
                    Submit Request
                    <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
