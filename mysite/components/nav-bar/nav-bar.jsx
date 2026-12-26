/** @format */

import Link from "next/link";
import { TransitionLink } from "../utilis/transitionLink";

export const FlipNav = () => {
  return (
    <nav className='navbar-container'>
      <NavLeft />
    </nav>
  );
};

const NavLeft = () => {
  return (
    <div className='navbar'>
      <TransitionLink href='/'>
        <HomeIcon /> <p> Home</p>
      </TransitionLink>
      <TransitionLink href='/about'>About</TransitionLink>
      <TransitionLink href='/works'>Works</TransitionLink>
      <TransitionLink href='/articles'>Articles</TransitionLink>
    </div>
  );
};

const HomeIcon = () => {
  // Temp logo from https://logoipsum.com/
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M11.2247 25.526V21.7687C11.2247 20.8096 12.0079 20.0321 12.9741 20.0321H16.5058C16.9698 20.0321 17.4147 20.215 17.7428 20.5407C18.0709 20.8664 18.2552 21.3081 18.2552 21.7687V25.526C18.2522 25.9248 18.4098 26.3082 18.6927 26.5912C18.9757 26.8742 19.3608 27.0333 19.7625 27.0333H22.172C23.2973 27.0362 24.3776 26.5944 25.1743 25.8055C25.9711 25.0166 26.4189 23.9453 26.4189 22.8282V12.1243C26.4189 11.2218 26.0159 10.3659 25.3187 9.78688L17.1219 3.28808C15.6961 2.14862 13.6532 2.18541 12.2699 3.37546L4.26021 9.78688C3.52998 10.3488 3.09353 11.2073 3.07196 12.1243V22.8173C3.07196 25.1457 4.97336 27.0333 7.31886 27.0333H9.67336C10.5076 27.0333 11.1856 26.3651 11.1917 25.5369L11.2247 25.526Z'
        fill='black'
      />
    </svg>
  );
};
