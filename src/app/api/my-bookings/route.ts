import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const travelerId = searchParams.get("travelerId");

    if (!travelerId) {
      return NextResponse.json(
        { error: "Traveler ID required" },
        { status: 400 }
      );
    }

    const bookings = await prisma.booking.findMany({
      where: {
        travelerId,
      },
      include: {
        trip: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(bookings);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}