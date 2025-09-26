"use client";

import { useEffect, useState } from "react";
import DoctorsCard from "../DoctorsCard/DoctorsCard";
import { motion } from "framer-motion";
import { FilterIcon } from "lucide-react";

export default function DoctorSection() {
  const [doctors, setDoctors] = useState([]);
  const [selectedSpec, setSelectedSpec] = useState("All");
  const [specializations, setSpecializations] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("/api/all-doctor");
        const data = await res.json();
        setDoctors(data);

        const specs = [
          "All",
          ...new Set(data.map((doc) => doc.specialization)),
        ];
        setSpecializations(specs);
      } catch (err) {
        console.error("Error fetching doctors:", err);
      }
    };
    fetchDoctors();
  }, []);

  const filteredDoctors =
    selectedSpec === "All"
      ? doctors
      : doctors.filter((doc) => doc.specialization === selectedSpec);

  const doctorsToShow =
    selectedSpec === "All" ? filteredDoctors.slice(0, 9) : filteredDoctors;

  return (
    <section className="max-w-7xl mx-auto px-6 relative">
      {/* Heading */}
      <motion.h1
        className="text-3xl md:text-4xl font-bold mb-6 text-left"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
       Meet Our <br /> Dedicated Experts
      </motion.h1>

      <div className="flex gap-8 flex-col md:flex-row">
        {/* Static Sidebar */}
        <div className="md:w-[25%]">
          <div className="sticky top-20 flex flex-col text-left bg-white p-4 shadow-xl h-fit rounded-xl border space-y-3.5">
            {/* Filter Heading */}
            <div className="flex items-center gap-2 mb-3">
              <FilterIcon className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold">
                Filter By Specialization
              </h3>
            </div>

            {/* Specialization Tabs */}
            {specializations.map((spec) => (
              <p
                key={spec}
                onClick={() => setSelectedSpec(spec)}
                className={`cursor-pointer text-sm md:text-base font-medium rounded p-2 transition truncate
                  ${
                    selectedSpec === spec
                      ? "bg-green-600 text-white"
                      : "hover:bg-green-500 hover:text-white"
                  }`}
              >
                {spec}
              </p>
            ))}
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="md:w-[75%]">
          {doctorsToShow.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctorsToShow.map((doc) => (
                <DoctorsCard key={doc._id} doctor={doc} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400">
              No doctors found
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
