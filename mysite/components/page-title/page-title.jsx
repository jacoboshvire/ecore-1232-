/** @format */

import React from "react";

export const Pagetitle = () => {
  return (
    <div className='page_title'>
      <PageTitle />
    </div>
  );
};

const PageTitle = () => {
  return (
    <div className='TitleContainer'>
      <Backbtn />
    </div>
  );
};

const titleIconAbout = () => {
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
        fill='black'
      />
    </svg>
  );
};

const titleIconWork = () => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M13.45 4.8802H16.52C20.21 4.8802 22.01 6.8502 22 10.8902V15.7602C22 19.6202 19.62 22.0002 15.75 22.0002H8.24C4.39 22.0002 2 19.6202 2 15.7502V8.2402C2 4.1002 3.84 2.0002 7.47 2.0002H9.05C9.981 1.9902 10.85 2.4202 11.42 3.1502L12.3 4.3202C12.58 4.6702 13 4.8802 13.45 4.8802ZM7.37 15.2902H16.63C17.04 15.2902 17.37 14.9502 17.37 14.5402C17.37 14.1202 17.04 13.7902 16.63 13.7902H7.37C6.95 13.7902 6.62 14.1202 6.62 14.5402C6.62 14.9502 6.95 15.2902 7.37 15.2902Z'
        fillRule='evenodd'
        clipRule='evenodd'
        fill='black'
      />
    </svg>
  );
};
