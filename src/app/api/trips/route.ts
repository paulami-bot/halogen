import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.hostId) {
      return NextResponse.json(
        { error: "Host ID is required" },
        { status: 400 }
      );
    }

    const trip = await prisma.package.create({
  data: {
    title: body.title,
    destination: body.destination,

    duration: body.duration,
    month: body.month,

    price: Number(body.price),

    maxGroupSize: Number(body.seats),
    availableSeats: Number(body.seats),

    groupType: body.groupType,

    description: body.description,

    hotelName: body.hotelName,
    area: body.area,
    meetingPoint: body.meetingPoint,

    inclusions: body.inclusions,
    exclusions: body.exclusions,
    itinerary: body.itinerary,

    hostId: body.hostId,
  },
});

    return NextResponse.json({
      message: "Trip created successfully",
      trip,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to create trip" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const trips = await prisma.package.findMany({
      orderBy: {
        createdAt: "desc",
      },
      include: {
        host: true,
      },
    });

    return NextResponse.json(trips);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch trips" },
      { status: 500 }
    );
  }
}