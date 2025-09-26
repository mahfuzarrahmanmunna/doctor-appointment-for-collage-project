"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, Shield, CalendarCheck, Video } from "lucide-react"; // lucide-react icons
import DocNowImage from "../../../../public/whyDocNow.jpg";

export default function WhyDocNow() {
  return (
    <section className="pt-16 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="lg:w-1/2 w-full text-center lg:text-left space-y-6">
          <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">
              Why Choose <span className="text-green-600">DocNow</span>
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg mt-4 leading-relaxed">
              DocNow makes finding and booking doctors quick and easy. Our
              platform ensures you get trusted medical support with just a few clicks.
            </p>

            {/* Features */}
            <ul className="space-y-4 mt-6">
              <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
                Verified and experienced doctors
              </li>
              <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <CalendarCheck className="w-6 h-6 text-blue-500" />
                Instant appointment booking
              </li>
              <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <Shield className="w-6 h-6 text-purple-500" />
                Secure & private consultations
              </li>
              <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <Video className="w-6 h-6 text-red-500" />
                Seamless online video consultations
              </li>
            </ul>
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2 w-full flex justify-center">
          <div className="w-full shadow-lg rounded-2xl overflow-hidden">
            <div className="relative w-full h-80 md:h-[370px]">
              <Image
                src={DocNowImage}
                alt="Why DocNow"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
