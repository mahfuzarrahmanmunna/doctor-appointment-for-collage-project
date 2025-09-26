"use client";
import React, { useState } from "react";

const Payments = () => {
  // Sample transactions data
  const [transactions] = useState([
    {
      id: "#TRX202501",
      patient: "John Doe",
      method: "Card",
      amount: 1500,
      date: "2025-09-20",
      status: "Paid",
    },
    {
      id: "#TRX202502",
      patient: "Sarah Lee",
      method: "Cash",
      amount: 2000,
      date: "2025-09-22",
      status: "Pending",
    },
    {
      id: "#TRX202503",
      patient: "Michael Brown",
      method: "Card",
      amount: 1800,
      date: "2025-09-23",
      status: "Paid",
    },
    {
      id: "#TRX202504",
      patient: "Sophia Davis",
      method: "Online",
      amount: 2200,
      date: "2025-09-24",
      status: "Pending",
    },
  ]);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Transactions</h1>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-gray-600">
            <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
              <tr>
                <th className="px-4 py-3">SL No</th>
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3">Patient Name</th>
                <th className="px-4 py-3">Payment Method</th>
                <th className="px-4 py-3">Amount (৳)</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((trx, index) => (
                <tr
                  key={trx.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{trx.id}</td>
                  <td className="px-4 py-3">{trx.patient}</td>
                  <td className="px-4 py-3">{trx.method}</td>
                  <td className="px-4 py-3">৳ {trx.amount}</td>
                  <td className="px-4 py-3">{trx.date}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        trx.status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {trx.status}
                    </span>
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

export default Payments;
