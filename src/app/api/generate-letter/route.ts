import { NextRequest, NextResponse } from "next/server";
import { STATE_DATA } from "@/lib/state-data";
import { generateLeaseBreakLetter } from "@/lib/letter-generator";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      state,
      tenantName,
      tenantAddress,
      landlordName,
      landlordAddress,
      unitAddress,
      monthlyRent,
      leaseEndDate,
      moveOutDate,
      reason,
      reasonDetails,
    } = body;

    if (!state || !tenantName || !landlordName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const stateLaw = STATE_DATA[state];
    if (!stateLaw) {
      return NextResponse.json(
        { error: "State not supported yet" },
        { status: 400 }
      );
    }

    const letter = generateLeaseBreakLetter(
      {
        tenantName,
        tenantAddress: tenantAddress || unitAddress || "",
        landlordName,
        landlordAddress: landlordAddress || "",
        unitAddress: unitAddress || "",
        stateAbbrev: state,
        monthlyRent: parseFloat(monthlyRent) || 0,
        leaseEndDate: leaseEndDate || "",
        moveOutDate: moveOutDate || "",
        reason: reason || "other",
        reasonDetails,
      },
      stateLaw
    );

    return NextResponse.json({ letter });
  } catch (error) {
    console.error("Letter generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate letter" },
      { status: 500 }
    );
  }
}
