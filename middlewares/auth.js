import jwt from "jsonwebtoken";

export async function verifyJWT(request) {
  try {
    const token = request.cookies.get("authToken")?.value;

    if (!token) {
      return { error: "Unauthorized: No token found in cookies", status: 401 };
    }

    const decoded = jwt.verify(token, process.env.AUTH_JWT_SECRET);
    return { user: decoded };
  } catch (err) {
    console.error("JWT verification error:", err.message);
    return { error: "Unauthorized: Invalid or expired token", status: 401 };
  }
}
