// File: /app/api/all-appointments/route.js
"use server";

import dbConnect from "@/database/dbConnect";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const db = await dbConnect();
        const collection = db.collection("appointments");

        const appointments = await collection.find({}).sort({ date: 1 }).toArray();

        const appointmentsFormatted = appointments.map((appt) => ({
            ...appt,
            _id: appt._id.toString(),
        }));

        return NextResponse.json({ success: true, data: appointmentsFormatted });
    } catch (error) {
        console.error("Error fetching all appointments:", error);
        return NextResponse.json(
            { success: false, error: "Server error" },
            { status: 500 }
        );
    }
}
