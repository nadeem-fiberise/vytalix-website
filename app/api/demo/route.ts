import { NextResponse } from "next/server";
import { parseDemoRequest } from "@/lib/demo";
import { demoRequestsCollection } from "@/lib/mongodb";
import { findPlace } from "@/lib/pincode";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = parseDemoRequest(body);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  // Visitors can correct the city and district, but the state always comes from the pincode.
  const place = findPlace(parsed.data.pincode);
  if (!place) {
    return NextResponse.json({ error: "We could not find this pincode. Check it or use a nearby one." }, { status: 400 });
  }

  try {
    const collection = await demoRequestsCollection();
    await collection.insertOne({ ...parsed.data, state: place.state, createdAt: new Date() });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Demo request failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "Your request could not be sent. Please try again." }, { status: 500 });
  }
}
