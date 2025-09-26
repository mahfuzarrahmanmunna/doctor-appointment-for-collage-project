import dbConnect from "@/database/dbConnect";
import { ObjectId } from "mongodb";

export async function GET(req, { params }) {
  try {
    console.log("Params received:", params); // debug

    const { id } = params;
    if (!id) {
      return new Response(JSON.stringify({ message: "ID is required" }), { status: 400 });
    }

    const db = await dbConnect();
    const collection = db.collection("test_user");

    const doctor = await collection.findOne(
      { _id: new ObjectId(id), }
    );

    if (!doctor) {
      return new Response(JSON.stringify({ message: "Doctor not found" }), { status: 404 });
    }

    console.log("Doctor fetched:", doctor); // debug

    return new Response(JSON.stringify(doctor), {
      status: 200,
      headers: { "Content-Type": "application/json" }, 
    });
  } catch (err) {
    console.error("Error fetching doctor:", err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
