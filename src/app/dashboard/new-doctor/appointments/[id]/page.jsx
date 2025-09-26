"use client"
import React, { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation"; // ✅ router import

const Prescription = () => {
  const router = useRouter(); // ✅ router init

  const patient = {
    name: "John Doe",
    age: 32,
    address: "123 Main Street, Dhaka",
    email: "p@gmail.com", // ✅ Patient email
    date: new Date().toLocaleDateString(),
  };

  const [medicines, setMedicines] = useState([]);
  const [newMedicine, setNewMedicine] = useState({
    name: "",
    power: "",
    instruction: "",
    duration: "",
  });
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setNewMedicine({ ...newMedicine, [e.target.name]: e.target.value });
  };

  const addMedicine = () => {
    if (newMedicine.name.trim() !== "") {
      setMedicines([...medicines, newMedicine]);
      setNewMedicine({ name: "", power: "", instruction: "", duration: "" });
    }
  };

  const cancelMedicine = (index) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  // ✅ Send to backend
  const sendToPatient = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/prescriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientEmail: patient.email,
          doctorName: "Dr. Bina Pandey",
          medicines,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setMedicines([]);
        toast.success("Successfully Sent Prescription");

        // ✅ redirect to overview page
        router.push("/dashboard/new-doctor"); 
      } else {
        toast.error("Error: " + data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg p-6 rounded-lg border mt-6 relative">
      {/* Header */}
      <div className="text-center border-b pb-2 mb-4">
        <h2 className="text-xl font-bold text-blue-700">DocNow HOSPITAL</h2>
        <p className="text-sm">Prescription Pad</p>
      </div>

      {/* Patient Info */}
      <div className="grid grid-cols-2 gap-4 text-sm mb-4">
        <p><strong>Name:</strong> {patient.name}</p>
        <p><strong>Age:</strong> {patient.age}</p>
        <p><strong>Address:</strong> {patient.address}</p>
        <p><strong>Date:</strong> {patient.date}</p>
      </div>

      {/* Medicines List */}
      <div className="mb-4">
        <h3 className="font-semibold text-lg mb-2">Medicines (Rx):</h3>
        {medicines.length === 0 ? (
          <p className="text-gray-500 italic">No medicines added yet</p>
        ) : (
          <table className="w-full text-sm border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">#</th>
                <th className="p-2 border">Medicine</th>
                <th className="p-2 border">Power</th>
                <th className="p-2 border">Instruction</th>
                <th className="p-2 border">Duration</th>
                {!done && <th className="p-2 border">Cancel</th>}
              </tr>
            </thead>
            <tbody>
              {medicines.map((med, i) => (
                <tr key={i}>
                  <td className="p-2 border">{i + 1}</td>
                  <td className="p-2 border">{med.name}</td>
                  <td className="p-2 border">{med.power}</td>
                  <td className="p-2 border">{med.instruction}</td>
                  <td className="p-2 border">{med.duration}</td>
                  {!done && (
                    <td className="p-2 border text-center">
                      <button
                        onClick={() => cancelMedicine(i)}
                        className="text-red-500 text-xs hover:underline"
                      >
                        Cancel
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add Medicine Form */}
      {!done && (
        <div>
          <div className="grid grid-cols-4 gap-2 mb-4">
            <input type="text" name="name" placeholder="Medicine Name"
              value={newMedicine.name} onChange={handleChange}
              className="border rounded p-2" />
            <input type="text" name="power" placeholder="Power (e.g. 500mg)"
              value={newMedicine.power} onChange={handleChange}
              className="border rounded p-2" />
            <input type="text" name="instruction" placeholder="Instruction (e.g. 1-0-1)"
              value={newMedicine.instruction} onChange={handleChange}
              className="border rounded p-2" />
            <input type="text" name="duration" placeholder="Duration (e.g. 5 days)"
              value={newMedicine.duration} onChange={handleChange}
              className="border rounded p-2" />
          </div>

          <button onClick={addMedicine} className="bg-blue-600 text-white px-4 py-2 rounded mb-6">
            Add Medicine
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="mt-8">
        <p className="mt-10"><strong>Signature:</strong>{" "}
          {done ? <span className="italic">Prof. Dr. M. Nazrul Islam</span> : "__________________"}
        </p>
      </div>

      {/* Done Button */}
      {!done && medicines.length > 0 && (
        <button onClick={() => setDone(true)} className="bg-green-600 text-white px-4 py-2 rounded mt-4">
          Done
        </button>
      )}

      {/* Send to Patient Button */}
      {done && (
        <button
          onClick={sendToPatient}
          disabled={loading}
          className="bg-purple-600 text-white px-4 py-2 rounded mt-6 w-full"
        >
          {loading ? "Sending..." : "Send to Patient"}
        </button>
      )}
    </div>
  );
};

export default Prescription;
