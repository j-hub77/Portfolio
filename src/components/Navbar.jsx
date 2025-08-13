import React, { useEffect, useState } from "react";
import { cn } from "../lib/utils";
import { Menu, X } from "lucide-react";
function Navbar() {
  const [isScroll, setIsScroll] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navBarData = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.screenY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <nav
        className={cn(
          "fixed w-full z-40 transition-all duration-300",
          isScroll ? "py-5 bg-background/80 backdrop-blur-md shadow-xs" : "py-5"
        )}>
        <div className="container flex items-center justify-between ">
          <a
            href="#hero"
            className="text-xl font-bold text-primary flex items-center">
            <span className="relative">
              <span className="text-glow text-foreground">Port</span>
              Folio
            </span>
          </a>

          {/* Desktop View */}
          <div className="hidden md:flex space-x-7 mr-25">
            {navBarData.map((item, key) => (
              <a
                key={key}
                href={item.href}
                className="text-foreground/80 hover:text-primary hover:text-glow transition-colors duration-300">
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile View */}

          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-foreground z-50"
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}{" "}
          </button>

          <div
            className={cn(
              "fixed inset-0 bg-background/95  z-40 flex justify-center items-center",
              "transition-all duration-300 md:hidden",
              isMenuOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            )}>

              <div className="flex flex-col space-y-8 text-xl">
                {navBarData.map((item, key) => (
                  <a
                    key={key}
                    href={item.href}
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
               </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
