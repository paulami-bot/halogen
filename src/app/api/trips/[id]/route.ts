import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const trip = await prisma.package.findUnique({
      where: {
        id,
      },
      include: {
        host: {
          include: {
            hostProfile: true,
          },
        },
      },
    });

    if (!trip) {
      return NextResponse.json(
        { error: "Trip not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(trip);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch trip" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.booking.deleteMany({
      where: {
        tripId: id,
      },
    });

    await prisma.package.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message: "Trip deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to delete trip",
      },
      {
        status: 500,
      }
    );
  }
}
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const trip = await prisma.package.update({
      where: {
        id,
      },
      data: {
        title: body.title,
        destination: body.destination,
        duration: body.duration,
        month: body.month,
        price: Number(body.price),

        maxGroupSize: Number(body.seats),

        groupType: body.groupType,

        description: body.description,

        hotelName: body.hotelName,
        area: body.area,
        meetingPoint: body.meetingPoint,

        inclusions: body.inclusions,
        exclusions: body.exclusions,
        itinerary: body.itinerary,
      },
    });

    return NextResponse.json(trip);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to update trip",
      },
      {
        status: 500,
      }
    );
  }
}