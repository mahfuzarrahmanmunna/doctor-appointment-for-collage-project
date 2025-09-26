"use client";

import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import DoctorsCard from "../DoctorsCard/DoctorsCard";




const DoctorBannerSlick = () => {
  
const [doctors, setDoctors] = useState([]);

useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("/api/all-doctor");
        const data = await res.json();
        setDoctors(data);

        // const specs = ["All", ...new Set(data.map(doc => doc.specialization))];
        // setSpecializations(specs);
      } catch (err) {
        console.error("Error fetching doctors:", err);
      }
    };
    fetchDoctors();
  }, []);
  const router = useRouter();

  const handleBook = (doctorName) => {
    router.push(`/dashboard/patient/book/${doctorName}`);
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    autoplay: true,         
    autoplaySpeed: 3000, 
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (

    <section
      className="relative w-full min-h-[800px] flex items-center px-6 md:px-12 py-12 bg-cover bg-center"
      style={{ backgroundImage: "url('/BANNER_PIC.jpg') " }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

      <div className="relative w-full px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Text */}
        <div className="text-white text-center md:text-left md:w-[70%] space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-20 drop-shadow-md leading-snug">
            <span className="text-green-400">Your Wellbeing,</span>
            Our Commitment
          </h1>

          <p className="text-lg md:text-xl drop-shadow-md"> Book appointments with trusted doctors anytime, anywhere.
            Book appointments with trusted doctors anytime, anywhere.
          </p>
          <Button
            onClick={() => router.push("/doctors")}
            className="bg-green-600 hover:bg-green-700 text-white mt-4 py-4"
          >
            Learn More
          </Button>
        </div>

        {/* Right Doctor Cards Carousel */}
        <div className="w-full md:w-[30%]">
          <Slider {...settings}>
            {doctors.map(doc => (
                            <DoctorsCard key={doc._id} doctor={doc} />
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default DoctorBannerSlick;
