"use client";

import React, { useEffect, useState } from "react";
import { useSession, signIn } from "next-auth/react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function MyAppointments() {
  const { data: session, status } = useSession();
  const [appointments, setAppointments] = useState([]);
  const [ambulances, setAmbulances] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ambulanceError, setAmbulanceError] = useState("");
  const [prescriptionError, setPrescriptionError] = useState("");

  // Date + Time formatting
  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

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
        if (data.success) setAppointments(data.data || []);
        else setError(data.error || "Failed to fetch appointments");
      } catch (err) {
        setError("Error fetching appointments");
      }
    };

    const fetchAmbulanceBookings = async () => {
      try {
        const res = await fetch(
          `/api/ambulance-booking?email=${encodeURIComponent(session.user.email)}`
        );
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) setAmbulances(data.data);
        else setAmbulanceError(data.error || "Failed to fetch ambulance bookings");
      } catch (err) {
        setAmbulances([]);
        setAmbulanceError("Error fetching ambulance bookings");
      }
    };

    const fetchPrescriptions = async () => {
      try {
        const res = await fetch(`/api/prescriptions?email=p@gmail.com`);
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) setPrescriptions(data.data);
        else setPrescriptionError(data.error || "Failed to fetch prescriptions");
      } catch (err) {
        setPrescriptions([]);
        setPrescriptionError("Error fetching prescriptions");
      }
    };

    const fetchData = async () => {
      await Promise.all([fetchAppointments(), fetchAmbulanceBookings(), fetchPrescriptions()]);
      setLoading(false);
    };

    fetchData();
  }, [session, status]);

  // 🔹 Download Prescription as PDF
  const downloadPrescriptionPDF = (prescription) => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("DocNow Hospital", 14, 20);
    doc.setFontSize(12);
    doc.text("Prescription", 14, 28);
    doc.text(`Doctor: ${prescription.doctorName}`, 14, 36);
    doc.text(`Patient: ${prescription.patientEmail}`, 14, 44);
    

    const rows = prescription.medicines.map((m, i) => [i + 1, m.name, m.power, m.instruction, m.duration]);

    autoTable(doc, {
      startY: 60,
      head: [["#", "Medicine", "Power", "Instruction", "Duration"]],
      body: rows,
    });

    doc.text(`Signature:  ${prescription.doctorName}`, 14, doc.lastAutoTable.finalY + 20);
    doc.text(`Date: ${new Date(prescription.createdAt).toLocaleDateString()}`, 14, 52);

    doc.save(`Prescription_${prescription._id}.pdf`);
  };

  // 🔹 Download Prescription as Image
  const downloadPrescriptionImage = (prescription) => {
    const doc = new jsPDF("p", "mm", "a4");

    doc.setFontSize(16);
    doc.text("DocNow Hospital", 14, 20);
    doc.setFontSize(12);
    doc.text("Prescription", 14, 28);
    doc.text(`Doctor: ${prescription.doctorName}`, 14, 36);
    doc.text(`Patient: ${prescription.patientEmail}`, 14, 44);
    doc.text(`Date: ${new Date(prescription.createdAt).toLocaleDateString()}`, 14, 52);

    const rows = prescription.medicines.map((m, i) => [i + 1, m.name, m.power, m.instruction, m.duration]);

    autoTable(doc, {
      startY: 60,
      head: [["#", "Medicine", "Power", "Instruction", "Duration"]],
      body: rows,
    });

    doc.text("Signature: ____________________", 14, doc.lastAutoTable.finalY + 20);

    const imageData = doc.output("dataurlstring");
    const link = document.createElement("a");
    link.href = imageData;
    link.download = `Prescription_${prescription._id}.png`;
    link.click();
  };

  // ---------- UI ----------
  if (status === "loading" || loading) return <div className="p-6 text-center">Loading your data...</div>;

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

  return (
    <div className="max-w-6xl mx-auto p-6 mt-20">
      <h1 className="text-3xl font-bold mb-6 text-center">My Records</h1>

      {/* ---------- Appointments Section ---------- */}
      <h2 className="text-2xl font-semibold mb-4 text-center">My Appointments</h2>
      {appointments.length === 0 ? (
        <p className="text-center mb-10">No appointments found.</p>
      ) : (
        <div className="overflow-x-auto mb-10">
          <table className="min-w-full bg-white rounded-lg shadow">
            <thead>
              <tr className="border-b">
                <th className="py-3 px-6">Doctor ID</th>
                <th className="py-3 px-6">Date</th>
                <th className="py-3 px-6">Phone</th>
                <th className="py-3 px-6">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt._id} className="border-b hover:bg-gray-100">
                  <td className="py-3 px-6">{appt.doctorId}</td>
                  <td className="py-3 px-6">{formatDateTime(appt.date)}</td>
                  <td className="py-3 px-6">{appt.phone}</td>
                  <td className="py-3 px-6">{appt.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ---------- Ambulance Section ---------- */}
      <h2 className="text-2xl font-semibold mb-4 text-center">My Ambulance Bookings</h2>
      {ambulanceError && <p className="text-red-600 text-center mb-4">{ambulanceError}</p>}
      {ambulances.length === 0 ? (
        <p className="text-center mb-10">No ambulance bookings found.</p>
      ) : (
        <div className="overflow-x-auto mb-10">
          <table className="min-w-full bg-white rounded-lg shadow">
            <thead>
              <tr className="border-b">
                <th className="py-3 px-6">Ambulance ID</th>
                <th className="py-3 px-6">Date</th>
                <th className="py-3 px-6">Address</th>
              </tr>
            </thead>
            <tbody>
              {ambulances.map((amb, i) => (
                <tr key={amb._id} className="border-b hover:bg-gray-100">
                  <td className="py-3 px-6">A5{i + 1}</td>
                  <td className="py-3 px-6">{formatDateTime(amb.createdAt)}</td>
                  <td className="py-3 px-6">{amb.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ---------- Prescription Section ---------- */}
      <h2 className="text-2xl font-semibold mb-4 text-center">My Prescriptions</h2>
      {prescriptionError && <p className="text-red-600 text-center mb-4">{prescriptionError}</p>}
      {prescriptions.length === 0 ? (
        <p className="text-center">No prescriptions found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow">
            <thead>
              <tr className="border-b">
                <th className="py-3 px-6">Doctor</th>
        
                
                <th className="py-3 px-6">Date</th>
                <th className="py-3 px-6">Download PDF</th>
               
              </tr>
            </thead>
            <tbody>
              {prescriptions.map((p) => (
                <tr key={p._id} className="border-b hover:bg-gray-100">
                  <td className="py-3 px-6">{p.doctorName}</td>
                  
                  
                  <td className="py-3 px-6">{formatDateTime(p.createdAt)}</td>
                  <td className="py-3 px-6">
                    <button
                      onClick={() => downloadPrescriptionPDF(p)}
                      className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                     PrescriptionPDF
                    </button>
                  </td>
                 
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
