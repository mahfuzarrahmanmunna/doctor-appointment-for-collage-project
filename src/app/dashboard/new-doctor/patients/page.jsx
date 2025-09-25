"use client";
import React, { useState } from "react";

const Patients = () => {
  // Sample patient data
  const [patients] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "+880123456789",
      appointments: [
        "2025-09-05",
        "2025-09-10",
        "2025-09-15",
        "2025-09-20",
        "2025-09-23",
      ],
    },
    {
      id: 2,
      name: "Sarah Lee",
      email: "sarah.lee@example.com",
      phone: "+880987654321",
      appointments: ["2025-09-12", "2025-09-22", "2025-09-24"],
    },
    {
      id: 3,
      name: "Michael Brown",
      email: "michael.brown@example.com",
      phone: "+880112233445",
      appointments: ["2025-09-03", "2025-09-14", "2025-09-20", "2025-09-23"],
    },
    {
      id: 4,
      name: "Sophia Davis",
      email: "sophia.davis@example.com",
      phone: "+880556677889",
      appointments: ["2025-09-18", "2025-09-24"],
    },
  ]);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Your Patients List</h1>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-gray-600">
            <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
              <tr>
                <th className="px-4 py-3">SL No</th>
                <th className="px-4 py-3">Patient Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Last Appointment</th>
                <th className="px-4 py-3">Appointments Count</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient, index) => {
                const lastAppointment =
                  patient.appointments[patient.appointments.length - 1];
                const count = patient.appointments.length;

                return (
                  <tr
                    key={patient.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-3">{index + 1}</td>
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {patient.name}
                    </td>
                    <td className="px-4 py-3">{patient.email}</td>
                    <td className="px-4 py-3">{patient.phone}</td>
                    <td className="px-4 py-3">{lastAppointment}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                        {count} Appointment{count > 1 ? "s" : ""}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Patients;
