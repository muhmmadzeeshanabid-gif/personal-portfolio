import React from "react";
import aboutMeImg from "../../assets/about-profile.jpeg";

const About = () => {
  return (
    <section id="about" className="py-20 bg-primary-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-24">
          <div className="relative w-full max-w-[500px] flex-shrink-0 flex flex-col items-center lg:items-start">
            <div className="border-2 border-primary-black p-3 rounded-2xl bg-primary-white shadow-xl relative z-10 overflow-hidden flex items-end">
              <img
                src={aboutMeImg}
                alt="Zeeshan Abid, frontend developer"
                className="w-full h-auto max-h-[420px] object-contain grayscale"
              />
            </div>

          </div>

          <div className="flex-1 space-y-8 relative pt-4 lg:pt-0">
            <h2 className="text-4xl md:text-5xl tracking-tight font-normal text-primary-black">
              About <span className="font-extrabold">Me</span>
            </h2>

            <div className="space-y-6 text-zinc-600 text-sm md:text-base leading-relaxed">
              <p>I’m Zeeshan Abid, a self-taught frontend developer based in Lahore, Pakistan, who enjoys turning ideas into responsive and intuitive web applications.</p>
              <p>My professional journey began in 2025 at Droidor, where I completed a one-year frontend development internship. Working on a real client project helped me gain practical experience in building reusable React components, integrating APIs, and developing authentication and checkout flows.</p>
              <p>Since then, I’ve built projects ranging from AI-powered applications to multilingual websites, with a focus on clean code and user experience.</p>
              <p>I’m currently pursuing a <strong className="font-semibold text-black">Bachelor of Science in Computer Science (BSCS)</strong> at Virtual University of Pakistan.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
