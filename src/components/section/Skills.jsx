import { skills } from "../../constants";

export default function Skills() {
  return (
    <section id="skills" className="pt-10 pb-20 -mt-[3px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-h2 tracking-tight font-normal mb-10">
          My <span className="font-extrabold">Skills</span>
        </h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {skills.map(({ label, icon }) => (
            <li
              key={label}
              className="group flex flex-col items-center justify-center gap-2 sm:gap-3 border-2 border-black rounded-btn px-2 py-3 sm:py-5 transition-colors hover:bg-black hover:text-white max-sm:last:col-span-2 max-sm:last:w-[calc(50%-0.5rem)] max-sm:last:justify-self-center"
            >
              <img src={icon} alt="" className="size-9 sm:size-11 object-contain group-hover:invert" />
              <span className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-center">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
