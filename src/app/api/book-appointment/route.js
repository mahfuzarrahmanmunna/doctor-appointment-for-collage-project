"use server";
import dbConnect from "@/database/dbConnect";

export async function POST(req) {
  try {
    const body = await req.json();
    const db = await dbConnect();

    const appointmentData = {
      doctorId: body.doctorId,
      name: body.name,
      email: body.email,
      phone: body.phone,
      date: new Date(body.date), 
      note: body.note || "",
      status: "pending", 
      createdAt: new Date(),
      updatedAt: new Date(),
      
    };

    const result = await db.collection("appointments").insertOne(appointmentData);

    return new Response(JSON.stringify({ success: true, id: result.insertedId }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error booking appointment:", error);
    return new Response(JSON.stringify({ success: false, error: "Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
