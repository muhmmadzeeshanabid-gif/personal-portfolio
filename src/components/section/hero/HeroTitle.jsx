import React from "react";

const HeroTitle = () => {
  return (
    <h1 className="text-[22px] min-[375px]:text-[26px] sm:text-[32px] md:text-[30px] lg:text-[39px] xl:text-[46px] leading-[1.5] md:leading-[1.5] tracking-tight text-primary-black font-normal">
      <span className="block">
        Hello, I&apos;m <span className="font-extrabold">Zeeshan Abid.</span>
      </span>
      <span className="block">
        <span className="font-extrabold uppercase">Frontend</span>{" "}
        <span className="font-extrabold uppercase text-stroke-responsive">
          Developer
        </span>
      </span>
      <span className="block md:text-[0.87em]">
        Based in <span className="font-extrabold">Lahore, Pakistan.</span>
      </span>
    </h1>
  );
};

export default HeroTitle;
