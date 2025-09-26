"use client";
import { UserStar, X } from "lucide-react";
import React, { useState } from "react";

// Sample doctor data with images
const doctorsData = [
  {
    id: 1,
    name: "Dr. Rahman",
    specialization: "Cardiologist",
    email: "rahman@example.com",
    phone: "0123456789",
    image: "https://i.pravatar.cc/150?img=1",
    bio: "Expert in heart diseases with 10 years of experience.",
  },
  {
    id: 2,
    name: "Dr. Karim",
    specialization: "Dermatologist",
    email: "karim@example.com",
    phone: "0987654321",
    image: "https://i.pravatar.cc/150?img=2",
    bio: "Specialist in skin care and dermatological treatments.",
  },
  {
    id: 3,
    name: "Dr. Sultana",
    specialization: "Pediatrician",
    email: "sultana@example.com",
    phone: "0112233445",
    image: "https://i.pravatar.cc/150?img=3",
    bio: "Child health expert with compassionate care.",
  },
];

const appointmentsData = [
  { id: 1, doctorId: 1, patientName: "Alice", date: "2025-09-26" },
  { id: 2, doctorId: 1, patientName: "Bob", date: "2025-09-27" },
  { id: 3, doctorId: 2, patientName: "Charlie", date: "2025-09-26" },
  { id: 4, doctorId: 2, patientName: "David", date: "2025-09-28" },
];

const AdminDashboard = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const openModal = (doctor) => setSelectedDoctor(doctor);
  const closeModal = () => setSelectedDoctor(null);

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
            {doctorsData.map((doctor) => {
              const doctorAppointments = appointmentsData.filter(
                (appt) => appt.doctorId === doctor.id
              );

              return (
                <tr
                  key={doctor.id}
                  className="cursor-pointer hover:bg-gray-50"
                  onClick={() => openModal(doctor)}
                >
                  {/* Doctor avatar + name */}
                  <td className="border  px-4 py-2 flex items-center gap-3">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <span>{doctor.name}</span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">{doctor.specialization}</td>
                  <td className="border border-gray-300 px-4 py-2">{doctorAppointments.length}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 font-bold text-lg"
              onClick={closeModal}
            >
              <X/>
            </button>
            <div className="flex flex-col items-center">
              <img
                src={selectedDoctor.image}
                alt={selectedDoctor.name}
                className="w-32 h-32 rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold mb-1">{selectedDoctor.name}</h3>
              <p className="text-gray-500 mb-2">{selectedDoctor.specialization}</p>
              <p className="text-gray-700 text-sm mb-1">Email: {selectedDoctor.email}</p>
              <p className="text-gray-700 text-sm mb-2">Phone: {selectedDoctor.phone}</p>
              <p className="text-gray-600 text-sm text-center">{selectedDoctor.bio}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
