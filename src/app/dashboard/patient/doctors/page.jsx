"use client";
import { UserStar, X } from "lucide-react";
import React, { useEffect, useState } from "react";

const AdminDashboard = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const openModal = (doctor) => setSelectedDoctor(doctor);
  const closeModal = () => setSelectedDoctor(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("/api/all-doctor", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (!res.ok) {
          throw new Error("Failed to fetch doctors");
        }
        const data = await res.json();
        setDoctors(data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  return (
    <div className="p-5 font-sans">
      <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
        <UserStar className="w-6 h-6 text-blue-500" />
        Doctor Management
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 divide-y divide-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left">Doctor</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Specialization</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Total Appointments</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-300">
            {doctors.map((doctor) => (
              <tr
                key={doctor._id}
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => openModal(doctor)}
              >
                <td className="border px-4 py-2 flex items-center gap-3">
                  <img
                    src={
                      doctor.profilePicture ||
                      "https://i.ibb.co.com/PGTzk2YC/portrait-handsome-male-doctor-stethoscope-600nw-2480850611.webp"
                    }
                    alt={doctor.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span>{doctor.name}</span>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {doctor.specialization || "N/A"}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {doctor.appointments ? doctor.appointments.length : 0}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 font-bold text-lg"
              onClick={closeModal}
            >
              <X />
            </button>
            <div className="flex flex-col items-center">
              <img
                src={
                  selectedDoctor.profilePicture ||
                  "https://i.ibb.co.com/PGTzk2YC/portrait-handsome-male-doctor-stethoscope-600nw-2480850611.webp"
                }
                alt={selectedDoctor.name}
                className="w-32 h-32 rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold mb-1">{selectedDoctor.name}</h3>
              <p className="text-gray-500 mb-2">{selectedDoctor.specialization || "N/A"}</p>
              <p className="text-gray-700 text-sm mb-1">Email: {selectedDoctor.email}</p>
              <p className="text-gray-700 text-sm mb-2">Phone: {selectedDoctor.phone}</p>
              <p className="text-gray-600 text-sm text-center">
                {selectedDoctor.bio || "No bio available"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
