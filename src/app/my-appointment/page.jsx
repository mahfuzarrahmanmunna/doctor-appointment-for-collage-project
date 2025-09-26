"use client";

import React, { useEffect, useState } from "react";
import { useSession, signIn } from "next-auth/react";

export default function MyAppointments() {
  const { data: session, status } = useSession();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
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
          `/api/appointments-by-email?email=${encodeURIComponent(
            session.user.email
          )}`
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
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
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

  if (appointments.length === 0) {
    return <div className="p-6 text-center">No appointments found.</div>;
  }

  // Common function to format date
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
          aria-label="Table view"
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
          aria-label="Card view"
        >
          Card View
        </button>
      </div>

      {/* Table View */}
      {view === "table" && (
        <div className="overflow-x-auto">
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
      )}

      {/* Card View */}
      {view === "card" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
    </div>
  );
}
