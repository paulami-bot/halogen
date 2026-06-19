import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const body = await req.json();
    const { status } = body;

    if (
      status !== "APPROVED" &&
      status !== "REJECTED"
    ) {
      return NextResponse.json(
        {
          error: "Invalid status",
        },
        {
          status: 400,
        }
      );
    }

    const existingBooking = await prisma.booking.findUnique({
      where: {
        id,
      },
      include: {
        trip: true,
      },
    });

    if (!existingBooking) {
      return NextResponse.json(
        {
          error: "Booking not found",
        },
        {
          status: 404,
        }
      );
    }

    if (existingBooking.status === "APPROVED") {
      return NextResponse.json(
        {
          error: "Booking already approved",
        },
        {
          status: 400,
        }
      );
    }

    if (status === "APPROVED") {
      if (existingBooking.trip.availableSeats <= 0) {
        return NextResponse.json(
          {
            error: "Trip is already full",
          },
          {
            status: 400,
          }
        );
      }

      await prisma.package.update({
        where: {
          id: existingBooking.trip.id,
        },
        data: {
          availableSeats: {
            decrement: 1,
          },
        },
      });
    }

    const booking = await prisma.booking.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });

    return NextResponse.json(booking);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to update booking",
      },
      {
        status: 500,
      }
    );
  }
}