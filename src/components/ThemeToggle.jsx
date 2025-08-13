import { Moon, Sun } from "lucide-react";
import React, { useEffect, useState } from "react";
import {cn} from "@/lib/utils"
function ThemeToggle() {
  const [isDarkTMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    let storeItem = localStorage.getItem("theme");
    if (storeItem === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      //   localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    }
  }, []);

  const handleToggle = () => {
    if (isDarkTMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };
  return (
    <div>
      <button
        onClick={handleToggle}
        className={cn(
          " fixed max-sm:hidden top-5 mx-[44%] z-50 p-2 rounded-full transition-colors duration-300", 
          "focus:outline-hidden cursor-pointer "
       )}>
        {isDarkTMode ? (
          <Sun className="h-6 w-6 text-yellow-300" />
        ) : (
          <Moon className="h-6 w-6 text-blue-900" />
        )}
      </button>
    </div>
  );
}

export default ThemeToggle;
