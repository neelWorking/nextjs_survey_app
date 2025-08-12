"use client";

import { useState } from "react";
import Header from "../Components/header/HeaderSection";
import LoginPopup from "../Components/LoginPopup";
import SurveyTable from "../Components/Survey";
import HeroSection from "../Components/heroSection/HeroSection";

export default function HomePage({ userLoggedIn }) {
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(userLoggedIn || false);

  return (
    <div>
      <Header
        isUserLoggedIn={isUserLoggedIn}
        setShowLoginPopup={setShowLoginPopup}
        setIsUserLoggedIn={setIsUserLoggedIn}
      />
      {!isUserLoggedIn ? (
        <HeroSection setShowLoginPopup={setShowLoginPopup} />
      ) : (
        <SurveyTable />
      )}
      <LoginPopup
        setIsUserLoggedIn={setIsUserLoggedIn}
        setShowLoginPopup={setShowLoginPopup}
        showLoginPopup={showLoginPopup}
      />
    </div>
  );
}
