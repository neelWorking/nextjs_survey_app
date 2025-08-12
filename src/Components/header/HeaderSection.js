"use client";

export default function Header({
  isUserLoggedIn,
  setIsUserLoggedIn,
  setShowLoginPopup,
}) {
  const handleLogout = async () => {
    try {
      const res = await fetch("/api/logout", {
        method: "POST",
        credentials: "include", // ensure cookie is sent
      });

      if (res.ok) {
        // Optionally clear state or navigate
        console.log("Logged out successfully");
      } else {
        console.error("Logout failed");
      }
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 shadow-sm">
      <nav className="max-w-[1200px]  mx-auto px-5 py-3 flex items-center justify-between md:items-center gap-4">
        {/* Logo */}
        <a
          href="#"
          className="text-base md:text-2xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent w-fit no-underline transition-colors"
        >
          Survey App
        </a>

        {/* Right Side - Buttons and Nav */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-6  md:w-auto">
          {!isUserLoggedIn ? (
            <button
              onClick={() => setShowLoginPopup(true)}
              className="px-4 cursor-pointer py-2 rounded-md bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-colors w-fit ml-auto md:w-auto"
            >
              Login
            </button>
          ) : (
            <div className="flex items-center w-full justify-between gap-4">
              <button
                onClick={() => {
                  setIsUserLoggedIn(false);
                  handleLogout();
                }}
                className="px-4 py-2 cursor-pointer rounded-md border border-indigo-500 text-indigo-500 font-medium hover:bg-indigo-50 transition-colors w-fit md:w-auto"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
