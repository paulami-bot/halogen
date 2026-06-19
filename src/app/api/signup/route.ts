import bcrypt from "bcrypt";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const existingUser = await prisma.user.findUnique({
      where: {
        email: body.email,
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(
      body.password,
      10
    );

    const user = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: hashedPassword,

        isHost: false,
        isVerifiedHost: false,
      },
    });

    return NextResponse.json({
      message: "User created successfully",

      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        isHost: user.isHost,
        isVerifiedHost: user.isVerifiedHost,
      },
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Signup failed" },
      { status: 500 }
    );
  }
}