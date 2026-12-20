import CvLink from "./CvLink";
import Brand from "./Brand";
import { useEffect, useRef } from "react";
import { NAV_LINKS } from "./navigation";


export default function MobileMenu({ activeLink, onLinkClick, onToggleMenu }) {
  const panel = useRef(null);
  useEffect(() => {
    const modal = panel.current;
    const desktop = window.matchMedia("(min-width: 768px)");
    const resize = () => { if (desktop.matches) onToggleMenu(); };
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    modal.showModal();
    desktop.addEventListener("change", resize);
    return () => {
      desktop.removeEventListener("change", resize);
      document.documentElement.style.overflow = before;
      modal.close();
    };
  }, [onToggleMenu]);

  return (
    <dialog id="mobile-links" ref={panel} className="mobile-panel font-sora" aria-label="Main navigation" onCancel={onToggleMenu} onClick={e=>{if(e.target===panel.current) onToggleMenu()}}>
      <div className="flex flex-col px-6 py-3">
        <div className="flex items-center justify-between">
          <div onClick={onToggleMenu}><Brand /></div>
          <button autoFocus aria-label="Close menu" onClick={onToggleMenu} className="grid place-items-center size-11 -mr-2">
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 5l14 14M5 19L19 5"/></svg>
          </button>
        </div>
        <div className="my-auto py-2">
          {["#about","#skills","#projects","#experience","#contact"].map(href => (
            <a key={href} href={href} aria-current={activeLink===href?"location":undefined}
              className="flex min-h-[clamp(44px,5.9dvh,58px)] items-center justify-start text-left border-b border-zinc-200 text-base font-bold hover:bg-zinc-50"
              onClick={e=>{ e.preventDefault(); panel.current.close(); onLinkClick(href); }}>
              {NAV_LINKS.find(link=>link.href===href).text}
            </a>
          ))}
          <CvLink className="mt-4" />
        </div>
      </div>
    </dialog>
  );
}
