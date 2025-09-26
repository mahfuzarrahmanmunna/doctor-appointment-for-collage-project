"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  CalendarDays,
  DollarSign,
  Activity,
  Ambulance,
} from "lucide-react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

// Stats Data
const stats = [
  { label: "Total Patients", value: "579", change: "+15%", icon: Users },
  { label: "Total Appointment", value: "54", change: "+10%", icon: CalendarDays },
  { label: "Total Income", value: "$8,399.24", change: "+28%", icon: DollarSign },
  { label: "Total Treatments", value: "112", change: "+12%", icon: Activity },
  { label: "Ambulance Bookings", value: "18", change: "+9%", icon: Ambulance },
];

// Chart Data
const chartData = [
  { month: "Jan", hospitalized: 120, outpatients: 90 },
  { month: "Feb", hospitalized: 150, outpatients: 100 },
  { month: "Mar", hospitalized: 130, outpatients: 98 },
  { month: "Apr", hospitalized: 100, outpatients: 70 },
  { month: "May", hospitalized: 160, outpatients: 120 },
  { month: "Jun", hospitalized: 200, outpatients: 140 },
];

// Appointment Data
const appointments = [
  { name: "Brooklyn Simmons", desc: "Allergy Testing", time: "Tomorrow 10:30" },
  { name: "Courtney Henry", desc: "Routine Lab Tests", time: "Tomorrow 10:00" },
  { name: "Sarah Miller Olivia", desc: "Chronic Disease Management", time: "Today 15:00" },
  { name: "Esther Howard", desc: "Allergy Testing", time: "Today 14:00" },
  { name: "Arlene McCoy", desc: "Routine Lab Tests", time: "Today 11:30" },
  { name: "Jane Cooper", desc: "Acute Illness", time: "Today 10:00" },
];

// Patient Data
const patients = [
  {
    name: "Brooklyn Simmons",
    gender: "Male",
    dob: "1995-03-18",
    age: "29",
    dept: "Cardiology",
    id: "#OM123AA",
  },
  {
    name: "Anthony Johnson",
    gender: "Male",
    dob: "1997-03-18",
    age: "27",
    dept: "Cardiology",
    id: "#AT456BB",
  },
  {
    name: "Sarah Miller Olivia",
    gender: "Female",
    dob: "1987-03-18",
    age: "35",
    dept: "Oncology",
    id: "#EA789CC",
  },
];

// 🚑 Ambulance Booking Data
const ambulanceBookings = [
  {
    patient: "Brooklyn Simmons",
    pickup: "Dhaka Medical College",
    destination: "Apollo Hospital",
    time: "2024-06-12 10:30 AM",
    status: "Confirmed",
  },
  {
    patient: "Anthony Johnson",
    pickup: "Chittagong General",
    destination: "Square Hospital",
    time: "2024-06-12 02:00 PM",
    status: "Pending",
  },
  {
    patient: "Sarah Miller Olivia",
    pickup: "Rajshahi Clinic",
    destination: "Dhaka Medical College",
    time: "2024-06-13 09:00 AM",
    status: "Completed",
  },
];

const OverView = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="text-gray-500">
        Overview of all your patients, income, and ambulance services
      </p>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mt-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="p-4">
              <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <h2 className="text-xl font-bold">{item.value}</h2>
                  <span className="text-green-600 text-sm">{item.change}</span>
                </div>
                <div className="bg-blue-50 p-2 rounded-lg">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Chart */}
        <Card className="col-span-2 p-4">
          <h2 className="font-semibold mb-4">Overview</h2>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="hospitalized" stroke="#2563eb" />
              <Line type="monotone" dataKey="outpatients" stroke="#16a34a" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Appointment List */}
        <Card className="p-4">
          <h2 className="font-semibold mb-4">Appointment List</h2>
          <ul className="space-y-4">
            {appointments.map((item, i) => (
              <li
                key={i}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
                <span className="text-xs text-gray-400">{item.time}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Patient List */}
      <Card className="p-4">
        <h2 className="font-semibold mb-4">Patient List</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 text-left text-sm text-gray-600">
                <th className="p-3">Name</th>
                <th className="p-3">Gender</th>
                <th className="p-3">Date of Birth</th>
                <th className="p-3">Age</th>
                <th className="p-3">Department</th>
                <th className="p-3">Patient ID</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p, i) => (
                <tr key={i} className="border-b text-sm">
                  <td className="p-3">{p.name}</td>
                  <td className="p-3">{p.gender}</td>
                  <td className="p-3">{p.dob}</td>
                  <td className="p-3">{p.age} years old</td>
                  <td className="p-3">{p.dept}</td>
                  <td className="p-3">{p.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* 🚑 Ambulance Booking List */}
      <Card className="p-4">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Ambulance className="w-5 h-5 text-red-500" /> Ambulance Bookings
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 text-left text-sm text-gray-600">
                <th className="p-3">Patient</th>
                <th className="p-3">Pickup Location</th>
                <th className="p-3">Destination</th>
                <th className="p-3">Time</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {ambulanceBookings.map((a, i) => (
                <tr key={i} className="border-b text-sm">
                  <td className="p-3">{a.patient}</td>
                  <td className="p-3">{a.pickup}</td>
                  <td className="p-3">{a.destination}</td>
                  <td className="p-3">{a.time}</td>
                  <td
                    className={`p-3 font-medium ${
                      a.status === "Confirmed"
                        ? "text-green-600"
                        : a.status === "Pending"
                        ? "text-yellow-600"
                        : "text-gray-500"
                    }`}
                  >
                    {a.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default OverView;
