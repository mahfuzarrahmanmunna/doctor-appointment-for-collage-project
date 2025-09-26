"use server";

import dbConnect from "@/database/dbConnect";

// Create Prescription
export async function POST(req) {
  try {
    const body = await req.json();
    const db = await dbConnect();

    if (!body.patientEmail || !body.doctorName || !body.medicines) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing required fields" }),
        { status: 400 }
      );
    }

    const prescriptionData = {
      patientEmail: body.patientEmail,
      doctorName: body.doctorName,
      medicines: body.medicines, // array
      createdAt: new Date(),
    };

    const result = await db.collection("prescriptions").insertOne(prescriptionData);

    return new Response(
      JSON.stringify({ success: true, id: result.insertedId }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error creating prescription:", error);
    return new Response(JSON.stringify({ success: false, error: "Server Error" }), {
      status: 500,
    });
  }
}

// Get Prescriptions (by email if provided)
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    const db = await dbConnect();
    let query = {};

    if (email) {
      query.patientEmail = email; // শুধু ওই patient এর prescription
    }

    const prescriptions = await db
      .collection("prescriptions")
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();

    return new Response(
      JSON.stringify({ success: true, data: prescriptions }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error fetching prescriptions:", error);
    return new Response(JSON.stringify({ success: false, error: "Server Error" }), {
      status: 500,
    });
  }
}
