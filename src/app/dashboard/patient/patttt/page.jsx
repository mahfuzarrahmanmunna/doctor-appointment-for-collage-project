"use client";
import React, { useEffect, useState } from "react";

// Sample patients and doctors
const patientsData = [
  { id: 1, name: "Alice", email: "alice@example.com", phone: "0123456789" },
  { id: 2, name: "Bob", email: "bob@example.com", phone: "0987654321" },
  { id: 3, name: "Charlie", email: "charlie@example.com", phone: "0112233445" },
];

const doctorsData = [
  { id: 1, name: "Dr. Rahman" },
  { id: 2, name: "Dr. Karim" },
  { id: 3, name: "Dr. Sultana" },
];

// Appointments with status
const initialAppointments = [
  { id: "B001", patientId: 1, doctorId: 1, date: "2025-09-26", status: "pending" },
  { id: "B002", patientId: 1, doctorId: 2, date: "2025-09-28", status: "pending" },
  { id: "B003", patientId: 2, doctorId: 2, date: "2025-09-27", status: "pending" },
  { id: "B004", patientId: 3, doctorId: 3, date: "2025-09-29", status: "pending" },
];

const Patients = () => {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [appointment, setAppointment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [patient, setPatient] = useState([]);
  console.log(appointment);
  console.log(patient);

  // Handle status update
  const updateStatus = (id, newStatus) => {
    setAppointments((prev) =>
      prev.map((appt) => (appt.id === id ? { ...appt, status: newStatus } : appt))
    );
  };

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("/api/all-appointment", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (!res.ok) {
          throw new Error("Failed to fetch doctors");
        }
        const data = await res.json();
        setAppointment(data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("/api/all-patient", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (!res.ok) {
          throw new Error("Failed to fetch doctors");
        }
        const data = await res.json();
        setPatient(data);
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
      <h2 className="text-2xl font-semibold mb-4">Patients & Bookings</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 divide-y divide-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left">Booking Code</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Patient</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Doctor</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Appointment Date</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-300">
            {appointments.map((appt) => {
              const patient = patientsData.find((p) => p.id === appt.patientId);
              const doctor = doctorsData.find((d) => d.id === appt.doctorId);

              return (
                <tr key={appt.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">{appt.id}</td>
                  <td className="border border-gray-300 px-4 py-2">{patient?.name}</td>
                  <td className="border border-gray-300 px-4 py-2">{doctor?.name}</td>
                  <td className="border border-gray-300 px-4 py-2">{appt.date}</td>
                  <td className="border border-gray-300 px-4 py-2 capitalize">
                    {appt.status}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 flex gap-2">
                    {appt.status === "pending" && (
                      <>
                        <button
                          className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
                          onClick={() => updateStatus(appt.id, "accepted")}
                        >
                          Accept
                        </button>
                        <button
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                          onClick={() => updateStatus(appt.id, "rejected")}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {appt.status !== "pending" && (
                      <span
                        className={`px-3 py-1 rounded text-white text-sm ${appt.status === "accepted" ? "bg-green-500" : "bg-red-500"
                          }`}
                      >
                        {appt.status}
                      </span>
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

export default Patients;
