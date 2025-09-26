"use client";

import React, { useEffect, useState } from "react";
import { useSession, signIn } from "next-auth/react";

export default function MyAppointments() {
  const { data: session, status } = useSession();
  const [appointments, setAppointments] = useState([]);
  const [ambulances, setAmbulances] = useState([]);
  console.log(ambulances)

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ambulanceError, setAmbulanceError] = useState("");

  const [view, setView] = useState("table"); // "table" or "card"

  useEffect(() => {
    if (status === "loading") return;

    if (!session?.user?.email) {
      setLoading(false);
      setError("Please login to see your appointments.");
      return;
    }

    const fetchAppointments = async () => {
      try {
        const res = await fetch(
          `/api/appointments-by-email?email=${encodeURIComponent(session.user.email)}`
        );
        const data = await res.json();

        if (data.success) {
          setAppointments(data.data);
          setError("");
        } else {
          setError(data.error || "Failed to fetch appointments");
        }
      } catch (err) {
        setError("Error fetching appointments");
        console.error(err);
      }
    };

    const fetchAmbulanceBookings = async () => {
    try {
      const res = await fetch(
        `/api/ambulance-booking?email=${encodeURIComponent(session.user.email)}`
      );
      const data = await res.json();

      if (data.success && Array.isArray(data.data)) {
        setAmbulances(data.data);
        setAmbulanceError("");
      } else {
        setAmbulances([]);
        setAmbulanceError(data.error || "Failed to fetch ambulance bookings");
      }
    } catch (err) {
      setAmbulances([]);
      setAmbulanceError("Error fetching ambulance bookings");
      console.error(err);
    }
  };


    const fetchData = async () => {
      await Promise.all([fetchAppointments(), fetchAmbulanceBookings()]);
      setLoading(false);
    };

    fetchData();
  }, [session, status]);

  if (status === "loading" || loading) {
    return <div className="p-6 text-center">Loading your appointments...</div>;
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-600">
        <p>{error}</p>
        {!session && (
          <button
            onClick={() => signIn()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
          >
            Login
          </button>
        )}
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-6 mt-20">
      <h1 className="text-3xl font-bold mb-6 text-center">My Appointments</h1>

      {/* View Toggle Buttons */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          className={`px-4 py-2 rounded ${
            view === "table"
              ? "bg-green-600 text-white"
              : "bg-gray-200 dark:bg-gray-700"
          }`}
          onClick={() => setView("table")}
        >
          Table View
        </button>
        <button
          className={`px-4 py-2 rounded ${
            view === "card"
              ? "bg-green-600 text-white"
              : "bg-gray-200 dark:bg-gray-700"
          }`}
          onClick={() => setView("card")}
        >
          Card View
        </button>
      </div>

      {/* ---------- Appointments Section ---------- */}
      {appointments.length === 0 ? (
        <p className="text-center mb-10">No appointments found.</p>
      ) : (
        <>
          {view === "table" ? (
            <div className="overflow-x-auto mb-10">
              <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg shadow">
                <thead>
                  <tr className="border-b border-gray-300 dark:border-gray-700">
                    <th className="text-left py-3 px-6">Doctor ID</th>
                    <th className="text-left py-3 px-6">Date</th>
                    <th className="text-left py-3 px-6">Phone</th>
                    <th className="text-left py-3 px-6">Status</th>
                    <th className="text-left py-3 px-6">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appt) => (
                    <tr
                      key={appt._id}
                      className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <td className="py-3 px-6">{appt.doctorId}</td>
                      <td className="py-3 px-6">{formatDate(appt.date)}</td>
                      <td className="py-3 px-6">{appt.phone}</td>
                      <td
                        className={`py-3 px-6 font-semibold ${
                          appt.status === "confirmed"
                            ? "text-green-600"
                            : appt.status === "pending"
                            ? "text-yellow-600"
                            : "text-red-600"
                        }`}
                      >
                        {appt.status || "pending"}
                      </td>
                      <td className="py-3 px-6">{appt.note || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {appointments.map((appt) => (
                <div
                  key={appt._id}
                  className="border rounded-lg p-4 shadow-md bg-white dark:bg-gray-800"
                >
                  <p>
                    <strong>Doctor ID:</strong> {appt.doctorId}
                  </p>
                  <p>
                    <strong>Date:</strong> {formatDate(appt.date)}
                  </p>
                  <p>
                    <strong>Phone:</strong> {appt.phone}
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      className={`font-semibold ${
                        appt.status === "confirmed"
                          ? "text-green-600"
                          : appt.status === "pending"
                          ? "text-yellow-600"
                          : "text-red-600"
                      }`}
                    >
                      {appt.status || "pending"}
                    </span>
                  </p>
                  {appt.note && (
                    <p>
                      <strong>Note:</strong> {appt.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* ---------- Ambulance Bookings Section ---------- */}
      <h2 className="text-2xl font-semibold mb-4 text-center">
        My Ambulance Bookings
      </h2>

      {ambulanceError && (
        <p className="text-red-600 text-center mb-4">{ambulanceError}</p>
      )}

      {ambulances.length === 0 && !ambulanceError ? (
        <p className="text-center">No ambulance bookings found.</p>
      ) : view === "table" ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg shadow">
            <thead>
              <tr className="border-b border-gray-300 dark:border-gray-700">
                <th className="text-left py-3 px-6">Ambulance ID</th>
                <th className="text-left py-3 px-6">Date</th>
                <th className="text-left py-3 px-6">Pickup Location</th>
                <th className="text-left py-3 px-6">Drop Location</th>
                <th className="text-left py-3 px-6">Status</th>
              </tr>
            </thead>
            <tbody>
              {ambulances.map((amb) => (
                <tr
                  key={amb._id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <td className="py-3 px-6">{amb.ambulanceId}</td>
                  <td className="py-3 px-6">{formatDate(amb.date)}</td>
                  <td className="py-3 px-6">{amb.pickupLocation}</td>
                  <td className="py-3 px-6">{amb.dropLocation}</td>
                  <td
                    className={`py-3 px-6 font-semibold ${
                      amb.status === "confirmed"
                        ? "text-green-600"
                        : amb.status === "pending"
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    {amb.status || "pending"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ambulances.map((amb) => (
            <div
              key={amb._id}
              className="border rounded-lg p-4 shadow-md bg-white dark:bg-gray-800"
            >
              <p>
                <strong>Ambulance ID:</strong> {amb.ambulanceId}
              </p>
              <p>
                <strong>Date:</strong> {formatDate(amb.date)}
              </p>
              <p>
                <strong>Pickup:</strong> {amb.pickupLocation}
              </p>
              <p>
                <strong>Drop:</strong> {amb.dropLocation}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`font-semibold ${
                    amb.status === "confirmed"
                      ? "text-green-600"
                      : amb.status === "pending"
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  {amb.status || "pending"}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
