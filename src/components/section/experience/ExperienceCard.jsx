import React from "react";

const ExperienceCard = ({ item }) => {
  const modal = React.useRef(null);
  return (
    <article className="border-2 border-zinc-800 rounded-btn p-5 sm:p-8 transition-all bg-transparent ">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <img src={item.icon} alt={item.company} className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" />
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-primary-white">
            {item.role} at {item.company}
          </h3>
        </div>
        <span className="text-sm sm:text-base font-semibold text-zinc-400">
          {item.period}
        </span>
      </div>
      {Array.isArray(item.description) ? (
        <ul className="list-disc pl-5 space-y-2 text-zinc-400 text-sm sm:text-base leading-relaxed">
          {item.description.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>
      ) : (
        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
          {item.description}
        </p>
      )}
      {item.certificate && <>
        <button type="button" onClick={() => modal.current.showModal()} className="mt-6 action action-light" aria-haspopup="dialog">View Certificate ↗</button>
        <dialog ref={modal} aria-labelledby="cert-title" className="m-auto rounded-xl bg-white text-black w-[min(94vw,920px)] max-h-[95dvh] overflow-auto backdrop:bg-black/80" onClick={e=>{if(e.target===modal.current) modal.current.close()}}>
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 id="cert-title" className="font-bold text-lg">Droidor Internship Certificate</h3>
              <button type="button" aria-label="Close certificate" onClick={()=>modal.current.close()} className="cursor-pointer text-3xl px-2">×</button>
            </div>
            <p className="text-zinc-600 text-sm mb-3">Frontend Development · 1 Aug 2025 – 31 Jul 2026</p>
            <img src={item.certificate} alt="Droidor internship certificate issued to Muhammad Zeeshan on 31 July 2026" className="max-h-[63dvh] w-full object-contain"/>
            <a href={item.certificate} download="Droidor-Internship.webp" className="mt-4 action">Download Certificate</a>
          </div>
        </dialog>
      </>}
    </article>
  );
};

export default ExperienceCard;
