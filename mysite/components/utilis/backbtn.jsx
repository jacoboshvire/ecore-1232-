/** @format */

"use client";

//useRoute hook

import { useRouter } from "next/navigation";

export default function Backbtn() {
  const router = useRouter();
  return (
    <div className='backbtn'>
      <div className='backIcon'></div>
      <div className='p'>Back</div>
    </div>
  );
}
