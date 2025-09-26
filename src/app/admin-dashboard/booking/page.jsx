"use client";
import React, { useState } from "react";

// Sample patients
const patients = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

// Sample doctors
const doctors = [
  { id: 1, name: "Dr. Rahman" },
  { id: 2, name: "Dr. Karim" },
];

// Sample ambulances
const ambulances = [
  { id: 1, name: "Ambulance 1", driver: "Mr. Rahim" },
  { id: 2, name: "Ambulance 2", driver: "Ms. Sultana" },
];

// Unified bookings
const initialBookings = [
  { id: "B001", type: "doctor", patientId: 1, itemId: 1, date: "2025-09-26", status: "pending" },
  { id: "B002", type: "doctor", patientId: 2, itemId: 2, date: "2025-09-27", status: "accepted" },
  { id: "B003", type: "ambulance", patientId: 1, itemId: 1, date: "2025-09-28", status: "pending" },
  { id: "B004", type: "ambulance", patientId: 2, itemId: 2, date: "2025-09-29", status: "rejected" },
];

const Bookings = () => {
  const [bookings, setBookings] = useState(initialBookings);

  const updateStatus = (id, newStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );
  };

  const getItemName = (booking) => {
    if (booking.type === "doctor") {
      const doctor = doctors.find((d) => d.id === booking.itemId);
      return doctor?.name;
    } else if (booking.type === "ambulance") {
      const ambulance = ambulances.find((a) => a.id === booking.itemId);
      return `${ambulance?.name} (${ambulance?.driver})`;
    }
    return "N/A";
  };

  return (
    <div className="p-5 font-sans">
      <h2 className="text-2xl font-semibold mb-4">All Bookings</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 divide-y divide-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left">Booking ID</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Patient</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Booking Type</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Details</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Date</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-300">
            {bookings.map((booking) => {
              const patient = patients.find((p) => p.id === booking.patientId);

              return (
                <tr key={booking.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">{booking.id}</td>
                  <td className="border border-gray-300 px-4 py-2">{patient?.name}</td>
                  <td className="border border-gray-300 px-4 py-2 capitalize">{booking.type}</td>
                  <td className="border border-gray-300 px-4 py-2">{getItemName(booking)}</td>
                  <td className="border border-gray-300 px-4 py-2">{booking.date}</td>
                  <td className="border border-gray-300 px-4 py-2 capitalize">
                    <span
                      className={`px-2 py-1 rounded text-white text-sm ${
                        booking.status === "accepted"
                          ? "bg-green-500"
                          : booking.status === "rejected"
                          ? "bg-red-500"
                          : "bg-yellow-500"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 flex gap-2">
                    {booking.status === "pending" && (
                      <>
                        <button
                          className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
                          onClick={() => updateStatus(booking.id, "accepted")}
                        >
                          Accept
                        </button>
                        <button
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                          onClick={() => updateStatus(booking.id, "rejected")}
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Bookings;
