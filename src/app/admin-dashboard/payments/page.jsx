"use client";
import React, { useState } from "react";

// Sample patients
const patients = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];

// Sample ambulances
const ambulances = [
  { id: "A001", name: "Ambulance 1" },
  { id: "A002", name: "Ambulance 2" },
];

// Sample bookings (ambulance)
const ambulanceBookings = [
  { id: "B001", ambulanceId: "A001", patientId: 1, from: "Ward 5", to: "City Hospital", amount: 500 },
  { id: "B002", ambulanceId: "A002", patientId: 2, from: "Home", to: "General Hospital", amount: 800 },
];

// Sample service payments (other patient services)
const patientPayments = [
  { id: "S001", patientId: 1, service: "Consultation", amount: 200 },
  { id: "S002", patientId: 3, service: "Lab Test", amount: 350 },
  { id: "S003", patientId: 2, service: "X-Ray", amount: 400 },
];

// Combine into a single payments array
const initialPayments = [
  ...ambulanceBookings.map((b, i) => ({
    id: `P${(i + 1).toString().padStart(3, "0")}`,
    type: "Ambulance",
    patientId: b.patientId,
    ambulanceId: b.ambulanceId,
    service: null,
    from: b.from,
    to: b.to,
    amount: b.amount,
    paymentMethod: ["Cash", "Card", "Online"][Math.floor(Math.random() * 3)],
    date: `2025-09-${Math.floor(Math.random() * 30 + 1).toString().padStart(2, "0")}`,
    status: ["Pending", "Paid", "Failed"][Math.floor(Math.random() * 3)],
  })),
  ...patientPayments.map((p, i) => ({
    id: `P${(ambulanceBookings.length + i + 1).toString().padStart(3, "0")}`,
    type: "Service",
    patientId: p.patientId,
    ambulanceId: null,
    service: p.service,
    from: null,
    to: null,
    amount: p.amount,
    paymentMethod: ["Cash", "Card", "Online"][Math.floor(Math.random() * 3)],
    date: `2025-09-${Math.floor(Math.random() * 30 + 1).toString().padStart(2, "0")}`,
    status: ["Pending", "Paid", "Failed"][Math.floor(Math.random() * 3)],
  })),
];

const PaymentsDashboard = () => {
  const [payments, setPayments] = useState(initialPayments);

  const getPatientName = (id) => patients.find((p) => p.id === id)?.name || "Unknown";
  const getAmbulanceName = (id) => ambulances.find((a) => a.id === id)?.name || "-";

  const updateStatus = (id, newStatus) => {
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status: newStatus } : p)));
  };

  return (
    <div className="p-5 font-sans">
      <h2 className="text-2xl font-semibold mb-4">Payments Dashboard</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 divide-y divide-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2">Payment ID</th>
              <th className="border border-gray-300 px-4 py-2">Patient</th>
              <th className="border border-gray-300 px-4 py-2">Type</th>
              <th className="border border-gray-300 px-4 py-2">Ambulance / Service</th>
              <th className="border border-gray-300 px-4 py-2">From</th>
              <th className="border border-gray-300 px-4 py-2">To</th>
              <th className="border border-gray-300 px-4 py-2">Amount</th>
              <th className="border border-gray-300 px-4 py-2">Payment Method</th>
              <th className="border border-gray-300 px-4 py-2">Date</th>
              <th className="border border-gray-300 px-4 py-2">Status</th>
              <th className="border border-gray-300 px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-300">
            {payments.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">{p.id}</td>
                <td className="border border-gray-300 px-4 py-2">{getPatientName(p.patientId)}</td>
                <td className="border border-gray-300 px-4 py-2">{p.type}</td>
                <td className="border border-gray-300 px-4 py-2">{p.type === "Ambulance" ? getAmbulanceName(p.ambulanceId) : p.service}</td>
                <td className="border border-gray-300 px-4 py-2">{p.from || "-"}</td>
                <td className="border border-gray-300 px-4 py-2">{p.to || "-"}</td>
                <td className="border border-gray-300 px-4 py-2">৳ {p.amount}</td>
                <td className="border border-gray-300 px-4 py-2">{p.paymentMethod}</td>
                <td className="border border-gray-300 px-4 py-2">{p.date}</td>
                <td className="border border-gray-300 px-4 py-2 capitalize">
                  <span
                    className={`px-2 py-1 rounded text-white text-sm ${
                      p.status === "Paid"
                        ? "bg-green-500"
                        : p.status === "Pending"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {p.status === "Pending" && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => updateStatus(p.id, "Paid")}
                        className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-xs"
                      >
                        Mark Paid
                      </button>
                      <button
                        onClick={() => updateStatus(p.id, "Failed")}
                        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
                      >
                        Mark Failed
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentsDashboard;
