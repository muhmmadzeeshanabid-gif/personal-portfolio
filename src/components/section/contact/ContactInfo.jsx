import React from "react";

const ContactInfo = () => {
  return (
    <div className="flex-1 space-y-8 lg:mt-[80px]">
      <div className="space-y-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] leading-tight font-extrabold text-primary-black tracking-tight">
          Let's{" "}
          <span className="font-extrabold uppercase text-stroke-responsive">
            talk
          </span>{" "}
          about
          <br />
          your project
        </h2>
        <p className="text-zinc-500 text-sm md:text-base max-w-lg leading-relaxed">
          Have a frontend role or a project in mind? Tell me what you’re building and how I can help.
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-base sm:text-xl md:text-2xl font-bold text-primary-black break-all">
          <a href="mailto:muhmmadzeeshanabid@gmail.com">
            muhmmadzeeshanabid@gmail.com
          </a>
        </p>
        <p className="text-lg sm:text-xl md:text-2xl font-bold text-primary-black">
          <a href="tel:+923216287487">+92 321 6287487</a>
        </p>
      </div>
    </div>
  );
};

export default ContactInfo;
