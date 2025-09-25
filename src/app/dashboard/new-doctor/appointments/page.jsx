"use client";
import React, { useState } from "react";

const Appointments = () => {
  // sample demo data
  const [appointments, setAppointments] = useState([
    {
      id: "#APT202501",
      patient: "John Doe",
      date: "2025-09-25",
      time: "10:30 AM",
      status: "Pending",
    },
    {
      id: "#APT202502",
      patient: "Sarah Lee",
      date: "2025-09-26",
      time: "2:00 PM",
      status: "Pending",
    },
    {
      id: "#APT202503",
      patient: "Michael Brown",
      date: "2025-09-27",
      time: "4:15 PM",
      status: "Confirmed",
    },
  ]);

  // handle accept / reject
  const updateStatus = (id, newStatus) => {
    setAppointments((prev) =>
      prev.map((appt) =>
        appt.id === id ? { ...appt, status: newStatus } : appt
      )
    );
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Manage Appointments</h1>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Appointment Requests
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-gray-600">
            <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
              <tr>
                <th className="px-4 py-3">SL No</th>
                <th className="px-4 py-3">Booking ID</th>
                <th className="px-4 py-3">Patient Name</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt, index) => (
                <tr
                  key={appt.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {appt.id}
                  </td>
                  <td className="px-4 py-3">{appt.patient}</td>
                  <td className="px-4 py-3">{appt.date}</td>
                  <td className="px-4 py-3">{appt.time}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        appt.status === "Confirmed"
                          ? "bg-green-100 text-green-700"
                          : appt.status === "Rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {appt.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 space-x-2">
                    {appt.status === "Pending" && (
                      <>
                        <button
                          onClick={() => updateStatus(appt.id, "Confirmed")}
                          className="px-3 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 transition"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateStatus(appt.id, "Rejected")}
                          className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 transition"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {appt.status !== "Pending" && (
                      <span className="text-gray-400 italic text-xs">
                        Action Taken
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
