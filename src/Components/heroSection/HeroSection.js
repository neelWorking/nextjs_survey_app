"use client";

export default function HeroSection({ isUserLogged, setShowLoginPopup }) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 px-4 overflow-x-hidden">
      <div className="text-center w-full max-w-2xl text-white">
        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold mb-4 break-words">
          Psoriasis & Atopic Dermatitis Survey
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl mb-8 opacity-90 break-words">
          Help us understand treatment preferences by participating in this
          short survey.
        </p>

        {/* CTA Button */}
        <button
          onClick={() => {
            if (!isUserLogged) {
              setShowLoginPopup(true);
            }
          }}
          className="inline-block px-8 py-3 bg-white text-purple-600 font-semibold text-lg rounded-full shadow-lg hover:shadow-xl hover:bg-gray-100 transition"
        >
          Login to Start Survey
        </button>
      </div>
    </section>
  );
}
