"use client";
import React from "react";
import {
  Users,
  CalendarDays,
  ClipboardList,
  UserCheck,
  Activity,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const OverViewDoctor = () => {
  // Sample bar chart data
  const data = [
    { month: "Jan", appointments: 30 },
    { month: "Feb", appointments: 45 },
    { month: "Mar", appointments: 28 },
    { month: "Apr", appointments: 55 },
    { month: "May", appointments: 48 },
    { month: "Jun", appointments: 60 },
    { month: "Jul", appointments: 72 },
    { month: "Aug", appointments: 50 },
  ];

  // Cards data
  const cards = [
    {
      label: "Total Patients",
      value: "1,245",
      change: "+12% this month",
      icon: Users,
    },
    {
      label: "Appointments",
      value: "320",
      change: "+8% this week",
      icon: CalendarDays,
    },
    {
      label: "Pending Cases",
      value: "18",
      change: "-3% from last week",
      icon: ClipboardList,
    },
    {
      label: "Successful Treatments",
      value: "1,110",
      change: "+15% this quarter",
      icon: UserCheck,
    },
    {
      label: "Active Patients",
      value: "92",
      change: "+6% ongoing",
      icon: Activity,
    },
  ];

  // Recent bookings data (for logged-in doctor)
  const bookings = [
    {
      id: "#APT202501",
      patient: "John Doe",
      date: "2025-09-20",
      status: "Confirmed",
    },
    {
      id: "#APT202502",
      patient: "Sarah Lee",
      date: "2025-09-22",
      status: "Pending",
    },
    {
      id: "#APT202503",
      patient: "Michael Brown",
      date: "2025-09-23",
      status: "Cancelled",
    },
    {
      id: "#APT202504",
      patient: "Sophia Davis",
      date: "2025-09-24",
      status: "Confirmed",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Heading */}
      <h1 className="text-2xl font-bold text-gray-800">
        Doctor Overview – Dr. Smith
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {cards.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <h2 className="text-xl font-bold text-gray-800">
                    {item.value}
                  </h2>
                  <span className="text-green-600 text-sm">{item.change}</span>
                </div>
                <div className="bg-blue-50 p-2 rounded-lg">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Monthly Appointments Overview
        </h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Bar dataKey="appointments" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Recent Bookings
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-gray-600">
            <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
              <tr>
                <th className="px-4 py-3">SL No</th>
                <th className="px-4 py-3">Booking ID</th>
                <th className="px-4 py-3">Patient Name</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, index) => (
                <tr
                  key={booking.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {booking.id}
                  </td>
                  <td className="px-4 py-3">{booking.patient}</td>
                  <td className="px-4 py-3">{booking.date}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        booking.status === "Confirmed"
                          ? "bg-green-100 text-green-700"
                          : booking.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {booking.status}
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

export default OverViewDoctor;
