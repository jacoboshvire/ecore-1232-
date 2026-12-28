/** @format */

"use client";

// Next.js hooks
import { usePathname } from "next/navigation";

// Components
import { TransitionLink } from "../utilis/transitionLink";

// Styles
import "../../style/nav-bar.css";

export const FlipNav = () => {
  return (
    <nav className='navbar-container' aria-label='Main navigation'>
      <NavLeft />
    </nav>
  );
};

const NavLeft = () => {
  const pathname = usePathname();

  const navItems = [
    {
      href: "/",
      label: "Home",
      Icon: HomeIcon,
    },
    {
      href: "/about",
      label: "About",
      Icon: AboutIcon,
    },
    {
      href: "/works",
      label: "Works",
      Icon: WorksIcon,
    },
    {
      href: "/articles",
      label: "Articles",
      Icon: ArticlesIcon,
    },
  ];

  return (
    <div className='navbar'>
      {navItems.map(({ href, label, Icon }) => {
        const isActive =
          href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <TransitionLink key={href} href={href}>
            <div className={`link_btu ${isActive ? "active" : ""}`}>
              <span className='nav-icon'>
                <Icon />
              </span>

              <span className='nav-label'>
                <span>{label}</span>
              </span>
            </div>
          </TransitionLink>
        );
      })}
    </div>
  );
};

// Keep your existing SVG components below:
// HomeIcon
// AboutIcon
// WorksIcon
// ArticlesIcon
