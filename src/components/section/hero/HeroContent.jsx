import React from "react";
import HeroSocialLinks from "./HeroSocialLinks";
import HeroTitle from "./HeroTitle";

const HeroContent = () => {
  return (
    <div className="flex-1 space-y-4 md:space-y-6 md:pt-[53px] pt-0">
      <HeroTitle />

      <p className="text-p2 text-zinc-500 max-w-xl">
        I build responsive, user-friendly web applications with React, Next.js and TypeScript.
        My work includes AI-powered applications, multilingual platforms and e-commerce experiences.
      </p>

      <HeroSocialLinks />
    </div>
  );
};

export default HeroContent;
