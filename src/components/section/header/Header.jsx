import React, { useState } from "react";
import Navbar from "../navbar/Navbar";
import Hero from "../hero/Hero";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);


  return (
    <header id="top" className="bg-primary-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Navbar
          onLinkClick={() => setIsOpen(false)}
          isOpen={isOpen}
          onToggleMenu={() => setIsOpen((prev) => !prev)}
        />
        <Hero />
      </div>
    </header>
  );
};

export default Header;
