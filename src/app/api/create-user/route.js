import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/dbConnect";
import User from "../../../../models/user";

// POST /api/auth/register
export async function POST(req) {
  try {
    const body = await req.json();
    const username = body?.username?.trim().toLowerCase();
    const password = body?.password?.trim();

    if (!username || !password) {
      return NextResponse.json(
        { message: "Username and password are required." },
        { status: 400 }
      );
    }

    if (username.length < 3 || password.length < 6) {
      return NextResponse.json(
        { message: "Username must be at least 3 chars & password 6 chars." },
        { status: 400 }
      );
    }

    await dbConnect();

    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return NextResponse.json(
        { message: "Username already exists." },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      username,
      password: hashedPassword,
    });

    return NextResponse.json(
      { message: "User created successfully." },
      { status: 201 }
    );
  } catch (err) {
    console.error("❌ Registration Error:", err);
    return NextResponse.json(
      { message: "Internal server error." },
      { status: 500 }
    );
  }
}
