// app/doctors/[id]/page.jsx
export default async function DoctorDetails({ params }) {
  const { id } = params;

  const res = await fetch(`http://localhost:3000/api/all-doctor/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch doctors");
  }

  const doctors = await res.json();
  const doctor = doctors.find((d) => d._id === id);

  if (!doctor) {
    return <h1>Doctor not found</h1>;
  }

  return (
    <div className="p-6 mt-28">
      <h1 className="text-2xl font-bold">{doctor.name}</h1>
      <p>Specialization: {doctor.specialization}</p>
      <p>Experience: {doctor.experience} years</p>
      <p>Consultation Fee: {doctor.consultationFee}</p>
      <p>Rating: {doctor.rating}</p>
    </div>
  );
}
