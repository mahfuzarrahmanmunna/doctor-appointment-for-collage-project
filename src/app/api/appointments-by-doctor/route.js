"use server";

import dbConnect from "@/database/dbConnect";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const doctorId = url.searchParams.get("doctorId");
    if (!doctorId) {
      return NextResponse.json(
        { success: false, error: "Missing doctorId parameter" },
        { status: 400 }
      );
    }

    const db = await dbConnect();

    const appointments = await db
      .collection("appointments")
      .find({ doctorId })
      .sort({ date: 1 })
      .toArray();

    // format _id as string
    const appointmentsFormatted = appointments.map((appt) => ({
      ...appt,
      _id: appt._id.toString(),
    }));

    return NextResponse.json({ success: true, data: appointmentsFormatted });
  } catch (error) {
    console.error("Error fetching appointments by doctor:", error);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
