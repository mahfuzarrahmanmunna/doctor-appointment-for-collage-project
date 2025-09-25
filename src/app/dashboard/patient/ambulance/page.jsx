"use client";
import React, { useState } from "react";

// Sample ambulances
const initialAmbulances = [
  { id: "A001", name: "Ambulance 1", driver: "Mr. Rahim", phone: "0123456789", status: "available" },
  { id: "A002", name: "Ambulance 2", driver: "Mr. Karim", phone: "0987654321", status: "on duty" },
];

// Sample patients
const patients = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

// Sample ambulance bookings
const initialBookings = [
  { id: "AB001", ambulanceId: "A001", patientId: 1, from: "Ward 5, City A", to: "City Hospital", date: "2025-09-26", status: "pending" },
  { id: "AB002", ambulanceId: "A002", patientId: 2, from: "Home, City B", to: "General Hospital", date: "2025-09-27", status: "accepted" },
  { id: "AB003", ambulanceId: "A001", patientId: 2, from: "Clinic, City A", to: "City Hospital", date: "2025-09-28", status: "pending" },
];

const AmbulanceManagement = () => {
  const [ambulances, setAmbulances] = useState(initialAmbulances);
  const [bookings, setBookings] = useState(initialBookings);

  // Toggle ambulance availability
  const toggleStatus = (id) => {
    setAmbulances((prev) =>
      prev.map((amb) =>
        amb.id === id
          ? { ...amb, status: amb.status === "available" ? "on duty" : "available" }
          : amb
      )
    );
  };

  // Update booking status
  const updateBookingStatus = (id, newStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );
  };

  const getPatientName = (id) => patients.find((p) => p.id === id)?.name || "Unknown";

  return (
    <div className="p-5 font-sans">
      <h2 className="text-2xl font-semibold mb-4">Ambulance Management</h2>

      {/* Ambulance Info Table */}
      

      {/* Ambulance Bookings Table */}
      <h3 className="text-xl font-semibold mb-2">Bookings</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 divide-y divide-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2">Booking ID</th>
              <th className="border border-gray-300 px-4 py-2">Patient</th>
              <th className="border border-gray-300 px-4 py-2">Ambulance</th>
              <th className="border border-gray-300 px-4 py-2">From</th>
              <th className="border border-gray-300 px-4 py-2">To</th>
              <th className="border border-gray-300 px-4 py-2">Date</th>
              <th className="border border-gray-300 px-4 py-2">Status</th>
              <th className="border border-gray-300 px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-300">
            {bookings.map((b) => {
              const ambulance = ambulances.find((a) => a.id === b.ambulanceId);
              const patientName = getPatientName(b.patientId);
              return (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">{b.id}</td>
                  <td className="border border-gray-300 px-4 py-2">{patientName}</td>
                  <td className="border border-gray-300 px-4 py-2">{ambulance?.name}</td>
                  <td className="border border-gray-300 px-4 py-2">{b.from}</td>
                  <td className="border border-gray-300 px-4 py-2">{b.to}</td>
                  <td className="border border-gray-300 px-4 py-2">{b.date}</td>
                  <td className="border border-gray-300 px-4 py-2 capitalize">
                    <span
                      className={`px-2 py-1 rounded text-white text-sm ${
                        b.status === "accepted"
                          ? "bg-green-500"
                          : b.status === "rejected"
                          ? "bg-red-500"
                          : "bg-yellow-500"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {b.status === "pending" && (
                      <div className="flex gap-1">
                        <button
                          onClick={() => updateBookingStatus(b.id, "accepted")}
                          className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-xs"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateBookingStatus(b.id, "rejected")}
                          className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h3 className="text-xl font-semibold mb-2 pt-10">Ambulances</h3>
      <div className="overflow-x-auto mb-6">
        <table className="min-w-full border border-gray-300 divide-y divide-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2">Ambulance ID</th>
              <th className="border border-gray-300 px-4 py-2">Name</th>
              <th className="border border-gray-300 px-4 py-2">Driver</th>
              <th className="border border-gray-300 px-4 py-2">Phone</th>
              <th className="border border-gray-300 px-4 py-2">Status</th>
              <th className="border border-gray-300 px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-300">
            {ambulances.map((amb) => (
              <tr key={amb.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">{amb.id}</td>
                <td className="border border-gray-300 px-4 py-2">{amb.name}</td>
                <td className="border border-gray-300 px-4 py-2">{amb.driver}</td>
                <td className="border border-gray-300 px-4 py-2">{amb.phone}</td>
                <td className="border border-gray-300 px-4 py-2 capitalize">
                  <span
                    className={`px-2 py-1 rounded text-white text-sm ${
                      amb.status === "available" ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {amb.status}
                  </span>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  <button
                    onClick={() => toggleStatus(amb.id)}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                  >
                    {amb.status === "available" ? "Set On Duty" : "Set Available"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AmbulanceManagement;
