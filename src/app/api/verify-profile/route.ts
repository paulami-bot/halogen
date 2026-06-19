import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const existingUser = await prisma.user.findUnique({
      where: {
        id: body.userId,
      },
    });

    if (!existingUser) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const hostProfile = await prisma.hostProfile.create({
  data: {
    governmentId: body.governmentId,
    bio: body.bio,
    experience: body.experience,
    phoneNumber: body.phoneNumber,
    userId: body.userId,
  },
});

    const updatedUser = await prisma.user.update({
      where: {
        id: body.userId,
      },
      data: {
        isHost: true,
        isVerifiedHost: true,
      },
    });

    return NextResponse.json({
      message: "Host verified successfully",
      hostProfile,
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        isHost: updatedUser.isHost,
        isVerifiedHost: updatedUser.isVerifiedHost,
      },
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Verification failed" },
      { status: 500 }
    );
  }
}