"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function DoctorDetails() {
  const { id } = useParams(); // URL থেকে doctor id আনবে
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    note: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchDoctors = async () => {
      try {
        const res = await fetch("/api/all-doctor");
        const data = await res.json();

        const foundDoctor = data.find((doc) => doc._id === id);
        setDoctor(foundDoctor || null);
      } catch (err) {
        console.error("Error fetching doctors:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const appointmentData = {
      doctorId: id,
      ...form,
    };

    try {
      const res = await fetch("/api/book-appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appointmentData),
      });

      if (res.ok) {
        setMessage("✅ Appointment booked successfully!");
        setForm({ name: "", email: "", phone: "", date: "", note: "" });
      } else {
        setMessage("❌ Failed to book appointment.");
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Error submitting form.");
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6 text-center text-lg font-medium">
        Loading doctor details...
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="max-w-7xl mx-auto p-6 text-center text-red-500">
        Doctor not found.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 mt-[120px]">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Doctor Info */}
        <div className="w-full lg:w-1/2 bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6">
          <img
            src={
              doctor.image ||
              "https://starhospitalsproduction.s3.amazonaws.com/dZmAgKYV2eCfSV8tqxqzOxDYrEqmkfFrnoel3pVo.jpg"
            }
            alt={doctor.name}
            className="w-full  h-64 rounded-xl mb-4"
          />
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            {doctor.name}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {doctor.specialization}
          </p>
          <p className="text-gray-500 dark:text-gray-400">
            Experience: {doctor.experience} years
          </p>
          <p className="text-gray-700 dark:text-gray-300 mt-2">
            {doctor.bio || "No bio available."}
          </p>
        </div>

        {/* Appointment Form */}
        <div className="w-full lg:w-1/2 bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Book Appointment with {doctor.name}
          </h3>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
            />
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              required
              className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
            />
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
            />
            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Additional Notes"
              className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
            />

            <button
              type="submit"
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg"
            >
              Confirm Booking
            </button>
          </form>

          {message && (
            <p className="mt-4 text-center font-medium text-green-600 dark:text-green-400">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
