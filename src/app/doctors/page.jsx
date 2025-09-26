"use client";

import { useEffect, useState } from "react";
// import DoctorsCard from "../DoctorsCard/DoctorsCard";
import { motion } from "framer-motion";
import { FilterIcon, LayoutGrid, Table as TableIcon } from "lucide-react";
import DoctorsCard from "@/components/HomePage/DoctorsCard/DoctorsCard";

export default function AllDoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [selectedSpec, setSelectedSpec] = useState("All");
  const [specializations, setSpecializations] = useState([]);
  const [viewType, setViewType] = useState("card"); // card | table

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("/api/all-doctor");
        const data = await res.json();
        setDoctors(data);

        const specs = ["All", ...new Set(data.map(doc => doc.specialization))];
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
      : doctors.filter(doc => doc.specialization === selectedSpec);

  return (
    <section className="max-w-7xl mx-auto p-6 relative">
      {/* Heading */}
      <motion.h1
        className="text-3xl md:text-4xl font-bold mb-6 text-left"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        All Doctors
      </motion.h1>

      <div className="flex gap-8">
        {/* Filter Sidebar */}
        <div className="w-[25%] flex flex-col text-left bg-white dark:bg-gray-900 p-4 shadow-2xl h-fit rounded-xl border space-y-3.5">
          <div className="flex items-center gap-2 mb-3">
            <FilterIcon className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-semibold">Filter By Specialization</h3>
          </div>

          {specializations.map(spec => (
            <p
              key={spec}
              onClick={() => setSelectedSpec(spec)}
              className={`cursor-pointer text-lg font-medium rounded p-2 transition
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

        {/* Doctors List (Card or Table) */}
        <div className="w-[75%]">
          {/* View Toggle Buttons */}
          <div className="flex justify-end gap-3 mb-4">
            <button
              onClick={() => setViewType("card")}
              className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition ${
                viewType === "card"
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 dark:bg-gray-800 hover:bg-green-500 hover:text-white"
              }`}
            >
              <LayoutGrid className="w-4 h-4" /> Card View
            </button>
            <button
              onClick={() => setViewType("table")}
              className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition ${
                viewType === "table"
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 dark:bg-gray-800 hover:bg-green-500 hover:text-white"
              }`}
            >
              <TableIcon className="w-4 h-4" /> Table View
            </button>
          </div>

          {filteredDoctors.length > 0 ? (
            viewType === "card" ? (
              // Card View
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.map(doc => (
                  <DoctorsCard key={doc._id} doctor={doc} />
                ))}
              </div>
            ) : (
              // Table View
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300 dark:border-gray-700">
                  <thead className="bg-gray-100 dark:bg-gray-800">
                    <tr>
                      <th className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left">
                        Name
                      </th>
                      <th className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left">
                        Specialization
                      </th>
                      <th className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left">
                        Experience
                      </th>
                      <th className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDoctors.map(doc => (
                      <tr
                        key={doc._id}
                        className="hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                      >
                        <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">
                          {doc.name}
                        </td>
                        <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">
                          {doc.specialization}
                        </td>
                        <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">
                          {doc.experience} yrs
                        </td>
                        <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">
                          <button className="px-3 py-1 text-sm rounded bg-green-600 text-white hover:bg-green-700">
                            View Profile
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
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
