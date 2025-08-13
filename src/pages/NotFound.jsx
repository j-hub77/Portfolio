import React from "react";
import StarBackground from "../components/StarBackground";
import ThemeToggle from "../components/ThemeToggle";
import Navbar from "../components/Navbar";
function NotFound() {
  return (
    <div className="">
      <StarBackground />
      <ThemeToggle />
      <Navbar />
      <div className="flex justify-center flex-col h-screen">
        <h1 className="text-3xl text-red-400 ">Not Found page !</h1>
      </div>
    </div>
  );
}

export default NotFound;
