/** @format */

"use client";

// Next.js hooks
import { usePathname } from "next/navigation";

// Components
import { TransitionLink } from "../utilis/transitionLink";

//react hooks
import { useState } from "react";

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

  const [isOpen, setIsOpen] = useState(false);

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

        const handleClick = () => {
          setIsOpen(!isOpen);
        };

        return (
          <TransitionLink key={href} href={href}>
            <div
              className={`link_btu ${isActive ? "active" : ""}`}
              onMouseEnter={handleClick}
            >
              <span className='nav-icon'>
                <Icon />
              </span>

              {isActive && (
                <span className='nav-label'>
                  <span>{label}</span>
                </span>
              )}

              {handleClick && (
                <span className={`nav-hover ${isOpen ? "open" : ""}`}>
                  <span>{label}</span>
                </span>
              )}
            </div>
          </TransitionLink>
        );
      })}
    </div>
  );
};

const HomeIcon = () => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 30 30'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M11.2247 25.526V21.7687C11.2247 20.8096 12.0079 20.0321 12.9741 20.0321H16.5058C16.9698 20.0321 17.4147 20.215 17.7428 20.5407C18.0709 20.8664 18.2552 21.3081 18.2552 21.7687V25.526C18.2522 25.9248 18.4098 26.3082 18.6927 26.5912C18.9757 26.8742 19.3608 27.0333 19.7625 27.0333H22.172C23.2973 27.0362 24.3776 26.5944 25.1743 25.8055C25.9711 25.0166 26.4189 23.9453 26.4189 22.8282V12.1243C26.4189 11.2218 26.0159 10.3659 25.3187 9.78688L17.1219 3.28808C15.6961 2.14862 13.6532 2.18541 12.2699 3.37546L4.26021 9.78688C3.52998 10.3488 3.09353 11.2073 3.07196 12.1243V22.8173C3.07196 25.1457 4.97336 27.0333 7.31886 27.0333H9.67336C10.5076 27.0333 11.1856 26.3651 11.1917 25.5369L11.2247 25.526Z'
        fill='white'
      />
    </svg>
  );
};

const AboutIcon = () => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M12 15.1738C16.3384 15.1738 19.9997 15.8789 20 18.5986C20 21.3197 16.3146 22 12 22C7.6625 22 4.00021 21.295 4 18.5752C4 15.8542 7.68538 15.1738 12 15.1738ZM12 2C14.9391 2 17.2939 4.354 17.2939 7.29102C17.2939 10.228 14.9391 12.583 12 12.583C9.0619 12.583 6.70605 10.228 6.70605 7.29102C6.70607 4.354 9.06191 2 12 2Z'
        fill='white'
      />
    </svg>
  );
};

const WorksIcon = () => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M13.4499 4.88017H16.5199C20.2099 4.88017 22.0099 6.85017 21.9999 10.8902V15.7602C21.9999 19.6202 19.6199 22.0002 15.7499 22.0002H8.23988C4.38988 22.0002 1.99988 19.6202 1.99988 15.7502V8.24017C1.99988 4.10017 3.83988 2.00017 7.46988 2.00017H9.04988C9.98088 1.99017 10.8499 2.42017 11.4199 3.15017L12.2999 4.32017C12.5799 4.67017 12.9999 4.88017 13.4499 4.88017ZM7.36988 15.2902H16.6299C17.0399 15.2902 17.3699 14.9502 17.3699 14.5402C17.3699 14.1202 17.0399 13.7902 16.6299 13.7902H7.36988C6.94988 13.7902 6.61988 14.1202 6.61988 14.5402C6.61988 14.9502 6.94988 15.2902 7.36988 15.2902Z'
        fillRule='evenodd'
        clipRule='evenodd'
        fill='white'
      />
    </svg>
  );
};

const ArticlesIcon = () => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M19.9902 18.9531C20.5471 18.9534 21 19.4124 21 19.9766C21 20.5418 20.5471 20.9998 19.9902 21H14.2793C13.7224 20.9998 13.2695 20.5419 13.2695 19.9766C13.2696 19.4124 13.7224 18.9533 14.2793 18.9531H19.9902ZM12.2412 3.95703C13.1538 2.78531 14.7463 2.67799 16.0303 3.69922L17.5049 4.87109C18.1097 5.34407 18.5134 5.96737 18.6514 6.62305C18.8105 7.34415 18.6403 8.05244 18.1631 8.66504L9.37598 20.0283C8.97274 20.544 8.37869 20.834 7.74219 20.8447L4.24023 20.8877C4.0493 20.8876 3.89009 20.7589 3.84766 20.5762L3.05176 17.125C2.91398 16.4909 3.05194 15.8352 3.45508 15.3301L9.68457 7.26758C9.79068 7.13908 9.98121 7.11856 10.1084 7.21387L12.7295 9.2998C12.8993 9.43955 13.1329 9.51467 13.377 9.48242C13.8969 9.41792 14.2474 8.94469 14.1943 8.43945C14.1625 8.18164 14.0349 7.96685 13.8652 7.80566C13.8122 7.76267 11.3184 5.7627 11.3184 5.7627C11.1593 5.63368 11.1276 5.39743 11.2549 5.2373L12.2412 3.95703Z'
        fill='white'
      />
    </svg>
  );
};
