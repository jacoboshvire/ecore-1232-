/** @format */

import React from "react";

export const Footer = () => {
  return (
    <div>
      <FooterContent />
    </div>
  );
};

const FooterContent = () => {
  return (
    <footer className='footer-container'>
      <p>&copy; {new Date().getFullYear()} My Website. All rights reserved.</p>
    </footer>
  );
};
