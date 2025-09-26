"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PhoneCall } from "lucide-react";
import { useRouter } from "next/navigation";

const AmbulanceService = () => {
  const router = useRouter();

  return (
    <div className="max-w-7xl mx-auto px-5">
      <div className="grid md:grid-cols-2 gap-10 items-center bg-white shadow-lg rounded-2xl p-6">
        {/* Left Content */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Emergency Ambulance Service
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We provide 24/7 emergency ambulance services with professional
            medical staff and fully equipped vehicles. Your safety is our top
            priority. Fast response, reliable, and always ready to help.
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            <button
              onClick={() => router.push("/ambulance-booking")}
              className="bg-green-600 cursor-pointer text-white px-6 py-2 rounded-lg shadow-md hover:bg-red-700 transition"
            >
              Emergency Book Now
            </button>

            <Button
              onClick={() => (window.location.href = "tel:+880123456789")}
              className="bg-white text-red-600 hover:bg-gray-100 flex items-center gap-2 border"
            >
              <PhoneCall className="w-5 h-5" />
              Call Now: +880 1234 567 89
            </Button>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full h-[300px] relative">
          <Image
            src="https://i.ibb.co.com/N2xn55sR/road-ambulance.webp"
            alt="Ambulance Service"
            fill
            className="object-cover rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default AmbulanceService;
