"use server";

import dbConnect from "@/database/dbConnect";

export async function GET() {
    try {
        const db = await dbConnect();
        const collection = db.collection("test_user");

        // role = "Patient" filter + password hide
        const patients = await collection
            .find({ role: "Patient" })
            .project({ password: 0 })
            .toArray();

        // Debug log
        console.log("Fetched patients:", patients);

        return new Response(JSON.stringify(patients), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (err) {
        console.error("Error fetching patients:", err);
        return new Response(
            JSON.stringify({ error: "Error fetching patients" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
        );
    }
}
