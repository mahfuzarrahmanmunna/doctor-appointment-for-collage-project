"use client";

import React, { useState } from "react";
import Image from "next/image";

const AmbulanceBooking = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    emergencyType: "",
    notes: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Ambulance Booking Data:", form);
    alert("Booking submitted! Check console for details.");
    setForm({ name: "", phone: "", address: "", emergencyType: "", notes: "" });
  };

  return (
    <div className="max-w-7xl mx-auto mt-24 mb-12 p-6">
      <div className="grid md:grid-cols-2 gap-12 bg-white shadow-lg rounded-2xl overflow-hidden">
        {/* Left Image + Details */}
        <div className="relative  w-full">
          <Image
            src="https://i.ibb.co.com/N2xn55sR/road-ambulance.webp"
            alt="Ambulance Service"
            fill
            className="object-cover"
          />
          <div className="absolute bottom-6 left-6 bg-white/90 dark:bg-gray-900/80 p-4 rounded-lg shadow-md max-w-lg">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
              Emergency Ambulance
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-2">
              24/7 emergency ambulance service with professional medical staff.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Fast response, reliable, and fully equipped vehicles for your safety.
            </p>
          </div>
        </div>

        {/* Right Booking Form */}
        <div className="p-6">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
            Book an Ambulance
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Fill out the form below and our emergency ambulance team will reach you promptly.
          </p>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full p-3 border rounded-lg"
            />
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              required
              className="w-full p-3 border rounded-lg"
            />
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Pickup Address"
              required
              className="w-full p-3 border rounded-lg"
            />
            <input
              type="text"
              name="emergencyType"
              value={form.emergencyType}
              onChange={handleChange}
              placeholder="Emergency Type (Accident, Medical, etc.)"
              className="w-full p-3 border rounded-lg"
            />
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Additional Notes"
              className="w-full p-3 border rounded-lg"
            />

            <button
              type="submit"
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg mt-2"
            >
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AmbulanceBooking;
