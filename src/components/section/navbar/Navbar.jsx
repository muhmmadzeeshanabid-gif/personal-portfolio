import CvLink from "./CvLink";
import hamburgerIcon from "../../../assets/othericon/icon-menu.svg";
import Brand from "./Brand";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";

export default function Navbar({activeLink,onLinkClick,isOpen,onToggleMenu}) {
  return (
    <nav className="za-nav" aria-label="Primary">
      <Brand />
      <NavLinks className="desktop-links" activeLink={activeLink} onLinkClick={onLinkClick}/>
      <div className="flex items-center gap-2">
        <CvLink className="cv-download" />
        <button type="button" className="menu-toggle" onClick={onToggleMenu} aria-label="Toggle menu" aria-expanded={isOpen} aria-haspopup="dialog">
          <img src={hamburgerIcon} alt="" width="24" height="24" />
        </button>
      </div>
      {isOpen && <MobileMenu {...{activeLink,onLinkClick,onToggleMenu}}/>}
    </nav>
  );
}
