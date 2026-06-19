import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { travelerId, tripId } = body;

    if (!travelerId || !tripId) {
      return NextResponse.json(
        {
          error: "Traveler ID and Trip ID are required",
        },
        {
          status: 400,
        }
      );
    }

    const traveler = await prisma.user.findUnique({
      where: {
        id: travelerId,
      },
    });

    if (!traveler) {
      return NextResponse.json(
        {
          error: "Traveler not found",
        },
        {
          status: 404,
        }
      );
    }

    const trip = await prisma.package.findUnique({
      where: {
        id: tripId,
      },
    });

    if (!trip) {
      return NextResponse.json(
        {
          error: "Trip not found",
        },
        {
          status: 404,
        }
      );
    }

    const existingBooking = await prisma.booking.findFirst({
      where: {
        travelerId,
        tripId,
      },
    });

    if (existingBooking) {
      return NextResponse.json(
        {
          error:
            "You have already requested to join this trip",
        },
        {
          status: 400,
        }
      );
    }

    const booking = await prisma.booking.create({
      data: {
        travelerId,
        tripId,
      },
    });

    return NextResponse.json(booking);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to create booking",
      },
      {
        status: 500,
      }
    );
  }
}