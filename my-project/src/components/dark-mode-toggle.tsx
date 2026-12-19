import { Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";

export const DarkModeToggle = () => {
  // State: hadda ma dark baa mise light?
  const [isDark, setIsDark] = useState(false);

  // Marka ugu horeysa ee page-gu soo kaco, fiiri waxa ku qoran localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Fadhiga marka la gujiyo
  const toggleDarkMode = () => {
    if (isDark) {
      // Hadda waa dark, u beddel light
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      // Hadda waa light, u beddel dark
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  return (
    <Button onClick={toggleDarkMode} variant="ghost" size="icon">
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
};