import dbConnect from "@/database/dbConnect";

export async function POST(req) {
  try {
    const db = await dbConnect();
    const collection = db.collection("ambulance_bookings");

    const data = await req.json();

    if (!data.name || !data.phone || !data.address) {
      return new Response(
        JSON.stringify({ success: false, message: "Name, Phone, and Address are required" }),
        { status: 400 }
      );
    }

    const result = await collection.insertOne({
      ...data,
      createdAt: new Date(),
    });

    return new Response(
      JSON.stringify({ success: true, message: "Booking submitted successfully", id: result.insertedId }),
      { status: 201 }
    );
  } catch (err) {
    console.error("Error saving booking:", err);
    return new Response(
      JSON.stringify({ success: false, message: "Server error", error: err.message }),
      { status: 500 }
    );
  }
}

// GET bookings by email query
// GET bookings by email OR all bookings if email not provided
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    const db = await dbConnect();
    const collection = db.collection("ambulance_bookings");

    let query = {};
    if (email) query.email = email;

    const bookings = await collection.find(query).toArray();

    return new Response(
      JSON.stringify({ success: true, count: bookings.length, bookings }),
      { status: 200 }
    );
  } catch (err) {
    console.error("Error fetching bookings:", err);
    return new Response(
      JSON.stringify({ success: false, message: "Server error", error: err.message }),
      { status: 500 }
    );
  }
}