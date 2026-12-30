/** @format */
"use client";
import Backbtn from "../utilis/backbtn";

//navigation hook
import { usePathname } from "next/navigation";

//style
import "../../style/page-title.css";

export const Pagetitle = () => {
  return (
    <div className='page_title'>
      <PageTitle />
    </div>
  );
};

const PageTitle = () => {
  const pathname = usePathname();

  const title = pathname.split("/").filter(Boolean).pop() || "home";
  return (
    <div className='TitleContainer'>
      <div className='Title'>
        {pathname.includes("/about") && <TitleIconAbout />}
        {pathname.includes("/work") && <TitleIconWork />}
        {pathname.includes("/articles") && <TitleIconArticles />}
        <h2>{title.charAt(0).toUpperCase() + title.slice(1)}</h2>
      </div>
      <Backbtn />
    </div>
  );
};

const TitleIconAbout = () => {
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

const TitleIconWork = () => {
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

const TitleIconArticles = () => {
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
        fill='black'
      />
    </svg>
  );
};
