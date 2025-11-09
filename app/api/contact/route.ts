import { NextResponse, NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Parse the JSON body
    const body = await req.json();
    const { name, email, phone, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Example: log or send email / save to DB
    console.log("Received contact form submission:", { name, email, phone, message });

    // Respond back to frontend
    return NextResponse.json(
      { success: true, message: "Thank you for contacting us!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error handling contact form:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
