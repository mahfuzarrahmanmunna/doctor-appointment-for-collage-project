// src/app/api/appointments-by-email/route.js
import dbConnect from "@/database/dbConnect";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return new Response(JSON.stringify({ success: false, error: "Email query parameter is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const db = await dbConnect();
    const appointments = await db
      .collection("appointments")
      .find({ email })
      .sort({ date: -1 })
      .toArray();

    return new Response(JSON.stringify({ success: true, data: appointments }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Error fetching appointments by email (GET):", error);
    return new Response(JSON.stringify({ success: false, error: "Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}


