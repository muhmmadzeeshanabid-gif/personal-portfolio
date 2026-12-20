import React from "react";
import Link from "../../common/Link";

import { NAV_LINKS } from "./navigation";

const NavLinks = ({ onLinkClick, className = "" }) => {
  return (
    <div className={className}>
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          text={link.text}
          onClick={onLinkClick}
        />
      ))}
    </div>
  );
};

export default NavLinks;
