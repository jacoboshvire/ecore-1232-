/** @format */

import Link from "next/link";
import { TransitionLink } from "../utils/TransitionLink";

const NavLeft = () => {
  return (
    <div className='flex items-center gap-6'>
      <TransitionLink href='/'>Home</TransitionLink>
      <TransitionLink href='/about'>About</TransitionLink>
      <TransitionLink href='/works'>Works</TransitionLink>
      <TransitionLink href='/articles'>Articles</TransitionLink>
    </div>
  );
};
