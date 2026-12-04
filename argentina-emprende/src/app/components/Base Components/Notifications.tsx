import React from "react";

export default function Notifications({
  style,
  notifications,
}: {
  style: string;
  notifications: number;
}) {
  return (
    <div className="flex">
      <div className="bg-white/20 md:bg-soft-bg w-9 h-9 md:w-7 md:h-7 rounded-full flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          height="24px"
          width="24px"
          fill="#ffffff"
          className={style}
        >
          <path d="M4,19V17H6V10Q6,7.93 7.25,6.31T10.5,4.2V3.5q0-0.63 0.44-1.06T12,2t1.06,0.44T13.5,3.5V4.2q2,0.5 3.25,2.11T18,10v7h2v2H4Zm8-7.5ZM12,22q-0.82,0-1.41-0.59T10,20h4q0,0.82-0.59,1.41T12,22ZM8,17h8V10q0-1.65-1.17-2.82T12,6T9.18,7.18T8,10v7Z" />
        </svg>
      </div>

      <p className="w-4 h-4 text-background flex items-center justify-center font-bold rounded-full bg-highlight text-overline mt-[-3px] ml-[-5px]">
        {notifications}
      </p>
    </div>
  );
}
