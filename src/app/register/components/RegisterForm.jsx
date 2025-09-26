"use client";
import React, { useState } from "react";
import Link from "next/link";
import { registerUser } from "@/app/actions/auth/registerUser";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const [role, setRole] = useState("Patient");
  const [loading, setLoading] = useState(false);
  const [availability, setAvailability] = useState({});
  const router = useRouter();

  // handle availability for doctor
  const handleAvailability = (day, value) => {
    setAvailability((prev) => ({
      ...prev,
      [day]: value ? value.split(",").map((t) => t.trim()) : [],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const phone = form.phone?.value;
    const profilePicture = form.profilePicture?.value;

    let payload = {
      name,
      email,
      password,
      phone,
      profilePicture,
      role,
    };

    if (role === "Patient") {
      payload = {
        ...payload,
        address: form.address?.value,
        age: form.age?.value,
      };
    } else if (role === "Doctor") {
      const certificates = form.certificates?.value
        ? form.certificates.value.split(",").map((c) => c.trim())
        : [];

      payload = {
        ...payload,
        specialization: form.specialization?.value,
        bio: form.bio?.value,
        location: form.location?.value,
        experience: form.experience?.value,
        consultationFee: Number(form.consultationFee?.value) || 0,
        rating: 0,
        certificates,
        availability,
        appointments: [],
        isVerified: false,
      };
    }

    try {
      const res = await registerUser(payload);
      if (res.success) {
        toast.success("Registration successful ✅");
        form.reset();
        setRole("Patient");
        setAvailability({});
        router.push("/");
      } else {
        toast.error(res.message || "Registration failed ❌");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl mx-auto space-y-6 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md"
    >
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white text-center">
        Register
      </h2>

      {/* Role Selection */}
      <div className="flex justify-between items-center gap-4">
        <label className="font-semibold text-gray-700 dark:text-gray-200">
          Select Role:
        </label>
        <select
          name="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border border-gray-300 dark:border-gray-600 px-3 py-2 rounded-lg bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200"
        >
          <option value="Patient">Patient</option>
          <option value="Doctor">Doctor</option>
        </select>
      </div>

      {/* Common Fields */}
      <Input label="Name" id="name" type="text" required />
      <Input label="Email" id="email" type="email" required />
      <Input label="Password" id="password" type="password" required />
      <Input label="Phone" id="phone" type="text" />
      <Input label="Profile Picture (URL)" id="profilePicture" type="text" />

      {/* Patient Fields */}
      {role === "Patient" && (
        <>
          <Input label="Address" id="address" type="text" />
          <Input label="Age" id="age" type="number" />
        </>
      )}

      {/* Doctor Fields */}
      {role === "Doctor" && (
        <>
          <Input label="Specialization" id="specialization" type="text" />
          <TextArea label="Bio" id="bio" />
          <Input label="Location" id="location" type="text" />
          <Input label="Experience" id="experience" type="text" />
          <Input label="Consultation Fee" id="consultationFee" type="number" />
          <Input
            label="Certificates (comma separated)"
            id="certificates"
            type="text"
          />

          {/* Availability */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-700 dark:text-gray-200">
              Availability
            </h3>
            {[
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ].map((day) => (
              <div key={day}>
                <label className="text-gray-600 dark:text-gray-300">
                  {day}:
                </label>
                <input
                  type="text"
                  placeholder="10:00 AM - 12:00 PM, 4:00 PM - 6:00 PM"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                  onBlur={(e) => handleAvailability(day, e.target.value)}
                />
              </div>
            ))}
          </div>
        </>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
        disabled={loading}
      >
        {loading ? "Signing Up..." : "Register"}
      </button>

      {/* Footer */}
      <p className="text-center text-gray-700 dark:text-gray-200">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-green-600 hover:underline font-semibold"
        >
          Login
        </Link>
      </p>
    </form>
  );
}

/* Small Reusable Input Component */
function Input({ label, id, type = "text", required = false }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-semibold text-gray-700 dark:text-gray-200"
      >
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={id}
        required={required}
        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
      />
    </div>
  );
}

/* Small Reusable TextArea Component */
function TextArea({ label, id }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-semibold text-gray-700 dark:text-gray-200"
      >
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
      />
    </div>
  );
}
