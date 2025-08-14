"use client";
import { setCookie } from "cookies-next";
import { useState } from "react";
import { IoIosUnlock } from "react-icons/io";

export default function LoginPopup({
  setIsUserLoggedIn,
  showLoginPopup,
  setShowLoginPopup,
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const userLogin = async () => {
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim().toLowerCase(),
          password: password.trim(),
        }),
      });

      const data = await res.json();

      console.log("Login response:", data?.message);

      if (data?.message == "Login successful") {
        const expDate = new Date();
        expDate.setDate(expDate.getDate() + 365 * 10); // 10 years from now

        setIsUserLoggedIn(true); // Update the login state
        setCookie("apiCallCount", data?.apiCallCount || 0, {
          maxAge: 365 * 10 * 24 * 60 * 60, // 10 years in seconds
          expires: expDate,
        });
        setCookie("maxApiCalls", data?.maxApiCalls || 0, {
          maxAge: 365 * 10 * 24 * 60 * 60, // 10 years in seconds
          expires: expDate,
        });
      }
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      // Optional: Close popup and reset form
      setShowLoginPopup(false);
      setUsername("");
      setPassword("");
    } catch (err) {
      setError("Something went wrong");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {showLoginPopup && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="relative w-full mx-4 md:w-[350px] bg-white p-6 rounded-lg shadow-lg">
            <p className="text-2xl font-bold text-gray-800 mb-4 text-center">
              Login
            </p>

            {/* Username Input */}
            <div className="relative mb-4">
              <span className="absolute font-semibold text-lg left-2 top-1/2 -translate-y-1/2 text-gray-600">
                @
              </span>
              <input
                type="text"
                autoFocus
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-8 pr-3 py-2 border-b-2 border-gray-300 text-black focus:outline-none focus:border-purple-500 text-sm"
              />
            </div>

            {/* Password Input */}
            <div className="relative mb-4">
              <IoIosUnlock className="absolute font-semibold text-lg left-2 top-1/2 -translate-y-1/2 text-gray-600" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-8 pr-3 py-2 border-b-2 border-gray-300 text-black focus:outline-none focus:border-purple-500 text-sm"
              />
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-sm text-red-600 text-center mb-2">{error}</p>
            )}

            {/* Submit Button */}
            <button
              onClick={userLogin}
              disabled={loading}
              type="submit"
              className="w-full cursor-pointer py-2 bg-purple-500 text-white font-medium text-sm rounded hover:bg-purple-600 transition mb-2"
            >
              {loading ? "Logging in..." : "Submit"}
            </button>

            {/* Close Button */}
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-sm md:text-xl"
              onClick={() => setShowLoginPopup(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
