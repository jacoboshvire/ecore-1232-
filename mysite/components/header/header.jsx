/** @format */

import React from "react";
import "../../style/header.css";

export const Header = () => {
  return (
    <div className='header_container'>
      <HeaderContent />
    </div>
  );
};

const contact = [
  {
    title: "phone number",
    href: "tel:+447823681817",
    icon: (
      <svg
        width='19'
        height='19'
        viewBox='0 0 19 19'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M9.03174 9.97239C13.0208 13.9604 13.9258 9.34672 16.4656 11.8848C18.9143 14.3328 20.3216 14.8232 17.2192 17.9247C16.8306 18.237 14.3616 21.9943 5.6846 13.3197C-2.99348 4.644 0.761585 2.17244 1.07397 1.78395C4.18387 -1.32615 4.66586 0.0893829 7.11449 2.53733C9.65436 5.0765 5.04266 5.98441 9.03174 9.97239Z'
          fillRule='evenodd'
          clipRule='evenodd'
          fill='black'
        />
      </svg>
    ),
  },
  {
    title: "email",
    href: "mailto:jacoshevier@gmail.com",
    icon: (
      <svg
        width='24'
        height='24'
        viewBox='0 0 24 24'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M16.939 3C18.28 3 19.57 3.53 20.519 4.481C21.469 5.43 22 6.71 22 8.05V15.95C22 18.74 19.73 21 16.939 21H7.06C4.269 21 2 18.74 2 15.95V8.05C2 5.26 4.259 3 7.06 3H16.939ZM18.53 9.54L18.61 9.46C18.849 9.17 18.849 8.75 18.599 8.46C18.46 8.311 18.269 8.22 18.07 8.2C17.86 8.189 17.66 8.26 17.509 8.4L13 12C12.42 12.481 11.589 12.481 11 12L6.5 8.4C6.189 8.17 5.759 8.2 5.5 8.47C5.23 8.74 5.2 9.17 5.429 9.47L5.56 9.6L10.11 13.15C10.67 13.59 11.349 13.83 12.06 13.83C12.769 13.83 13.46 13.59 14.019 13.15L18.53 9.54Z'
          fillRule='evenodd'
          clipRule='evenodd'
          fill='black'
        />
      </svg>
    ),
  },
];

const HeaderContent = () => {
  return (
    <header className='header'>
      <div className='logo_container'>
        <span className='logo_icon'></span>
        <h1 className='header_name'>Jacoshevire</h1>
      </div>

      <div className='header_contact'>
        {contact.map((contactItem, index) => (
          <a
            key={index}
            href={contactItem.href}
            target='_blank'
            rel='noopener noreferrer'
            className='header_contact_link'
          >
            {contactItem.icon}
          </a>
        ))}
      </div>
    </header>
  );
};
