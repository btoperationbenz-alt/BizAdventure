"use client";

import { useState, useEffect } from "react";

const ONBOARDING_KEY = "wintru_onboarding_complete";

export function Onboarding() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onboardingComplete = localStorage.getItem(ONBOARDING_KEY);
    if (!onboardingComplete) {
      setIsOpen(true);
    }
  }, []);

  if (!isOpen) {
    return null;
  }

  // This component is currently not rendered, but we keep the logic 
  // in case we want to re-enable it later.
  return null;
}
