import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/dbConnect";
import User from "../../../../models/user";

export async function POST(request) {
  try {
    const body = await request.json();
    const username = body?.username?.trim().toLowerCase();
    const password = body?.password?.trim();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    await dbConnect();

    const user = await User.findOne({ username });
    if (!user) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const tokenPayload = {
      id: user._id.toString(),
    };

    const token = jwt.sign(tokenPayload, process.env.AUTH_JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "180d", // default 6 months
    });

    // ✅ Secure cookie settings
    cookies().set("authToken", token, {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30 * 6, // 6 months
    });

    return NextResponse.json(
      {
        message: "Login successful",
        apiCallCount: user.apiCallCount ?? 0,
        maxApiCalls: parseInt(process.env.MAX_API_CALLS_PER_USER, 10) || 50, // Default max API calls
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Login Route Error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
