import { useState, useEffect } from "react";
import { prayerPrompts } from "@/lib/prayerPrompts";

export default function PrayerPrompt() {
  const [currentPrompt, setCurrentPrompt] = useState(prayerPrompts[0]);

  useEffect(() => {
    const updatePrompt = () => {
      const randomPrompt = prayerPrompts[Math.floor(Math.random() * prayerPrompts.length)];
      setCurrentPrompt(randomPrompt);
    };

    updatePrompt();
    const interval = setInterval(updatePrompt, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <p className="prayer-prompt">
      {currentPrompt}
    </p>
  );
}
