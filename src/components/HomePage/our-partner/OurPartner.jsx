'use client';
import React, { useEffect, useState } from "react";

const Partners = () => {
  const [partners, setPartners] = useState([]);

  useEffect(() => {
    fetch("/partners.json")
      .then((res) => res.json())
      .then((data) => setPartners(data));
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-10">
      <h2 className="text-2xl font-bold text-center">Our Partners</h2>
      <p className="text-center text-gray-500 mb-6">
        We pride in ourselves for some of our partners
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
        {partners.map((partner) => (
          <div
            key={partner.id}
             title={partner.name}
            className="relative group flex items-center justify-center rounded-lg bg-white p-6 transition"
          >
            <div  className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-blue-500 group-hover:animate-pulse pointer-events-none"></div>

            <img
              src={partner.logo}
              alt={partner.name}
              className="h-24 w-24 object-contain"
             
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Partners;
