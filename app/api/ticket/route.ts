import { NextResponse } from "next/server";
import { parseTicketRequest, ticketId } from "@/lib/ticket";
import { ticketsCollection } from "@/lib/mongodb";
import { findPlace } from "@/lib/pincode";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = parseTicketRequest(body);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const place = findPlace(parsed.data.pincode);
  if (!place) {
    return NextResponse.json({ error: "We could not find this pincode. Check it or use a nearby one." }, { status: 400 });
  }

  try {
    const collection = await ticketsCollection();
    const id = ticketId(parsed.data.serialNumber);
    await collection.insertOne({ ...parsed.data, ticketId: id, state: place.state, createdAt: new Date() });
    return NextResponse.json({ ok: true, ticketId: id });
  } catch (error) {
    console.error("Ticket request failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "Your ticket could not be created. Please try again." }, { status: 500 });
  }
}
