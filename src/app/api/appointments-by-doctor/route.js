"use server";

import dbConnect from "@/database/dbConnect";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const email = url.searchParams.get("email"); 

    const db = await dbConnect();
    const collection = db.collection("appointments");

    let filter = {};
    if (email && email.trim() !== "") {
      filter = { email };
    } 

    const appointments = await collection.find(filter).sort({ date: 1 }).toArray();

    const appointmentsFormatted = appointments.map((appt) => ({
      ...appt,
      _id: appt._id.toString(),
    }));

    return NextResponse.json({ success: true, data: appointmentsFormatted });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
