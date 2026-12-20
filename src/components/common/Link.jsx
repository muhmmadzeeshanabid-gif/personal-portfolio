import React from "react";

const Link = ({ href, text, className = "", isActive = false, onClick }) => {
  const baseClass =
    "font-bold cursor-pointer transition-all border-b-2 border-transparent text-base leading-6 text-primary-black pb-1";

  return (
    <a
      href={href}
      aria-current={isActive ? "location" : undefined}
      className={`${baseClass} ${isActive ? "text-primary-black" : ""} ${className}`}
      onClick={onClick}
    >
      {text}
    </a>
  );
};

export default Link;
