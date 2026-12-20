import React from "react";
import Link from "../../common/Link";

import { NAV_LINKS } from "./navigation";

const NavLinks = ({ activeLink, onLinkClick, className = "" }) => {
  return (
    <div className={className}>
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          text={link.text}
          isActive={activeLink === link.href}
          onClick={onLinkClick}
        />
      ))}
    </div>
  );
};

export default NavLinks;
