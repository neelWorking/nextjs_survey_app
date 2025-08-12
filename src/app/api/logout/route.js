import { NextResponse } from "next/server";
import { verifyJWT } from "../../../../middlewares/auth";
import { cookies } from "next/headers";

export async function POST(request) {
  const verification = await verifyJWT(request);

  if (verification.error) {
    return NextResponse.json(
      { error: verification.error },
      { status: verification.status }
    );
  }

  try {
    const cookieStore = cookies();

    const allCookies = cookieStore.getAll();

    const response = NextResponse.json(
      { message: "All cookies cleared. Logged out successfully." },
      { status: 200 }
    );

    for (const cookie of allCookies) {
      response.cookies.set({
        name: cookie.name,
        value: "", // Required
        maxAge: 0,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
      });
    }

    return response;
  } catch (error) {
    console.error("❌ Logout Error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
