import { NextResponse } from "next/server";
import { isPincode } from "@/lib/careers";
import { findPlace } from "@/lib/pincode";

export async function GET(_request: Request, { params }: { params: Promise<{ pincode: string }> }) {
  const { pincode } = await params;
  if (!isPincode(pincode)) {
    return NextResponse.json({ error: "Enter a valid 6-digit pincode." }, { status: 400 });
  }
  const place = findPlace(pincode);
  if (!place) {
    return NextResponse.json({ error: "Pincode not found." }, { status: 404 });
  }
  return NextResponse.json(place);
}
