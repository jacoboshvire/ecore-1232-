/** @format */

"use client";

//useRoute hook

import { useRouter } from "next/navigation";

export default function Backbtn() {
  const router = useRouter();
  return (
    <div className='backbtn' onClick={() => router.Back()}>
      <div className='backIcon'></div>
      <div className='p'>Back</div>
    </div>
  );
}

const backIcon = () => {
  return (
    <svg
      width='20'
      height='20'
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <g clip-path='url(#clip0_12_1722)'>
        <path d='M9.8821 14.5084C10.0771 14.4032 10.1987 14.2032 10.1987 13.9856V10.5977H16.8881C17.2259 10.5977 17.5 10.33 17.5 10C17.5 9.67009 17.2259 9.40231 16.8881 9.40231H10.1987V6.01443C10.1987 5.79607 10.0771 5.59603 9.8821 5.49163C9.68711 5.38563 9.44887 5.39281 9.2604 5.50836L2.78556 9.49396C2.6077 9.60394 2.5 9.79441 2.5 10C2.5 10.2056 2.6077 10.3961 2.78556 10.5061L9.2604 14.4917C9.35994 14.5523 9.47335 14.5833 9.58676 14.5833C9.68792 14.5833 9.78991 14.5578 9.8821 14.5084' />
      </g>
      <defs>
        <clipPath id='clip0_12_1722'>
          <rect width='20' height='20' fill='white' />
        </clipPath>
      </defs>
    </svg>
  );
};
