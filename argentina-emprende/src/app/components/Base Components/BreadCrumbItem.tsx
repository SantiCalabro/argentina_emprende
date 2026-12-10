import Link from "next/link";
import React from "react";

export default function BreadCrumbItem({
  link,
  label,
  arrow,
}: {
  link: string;
  label: string;
  arrow: boolean;
}) {
  return (
    <>
      {arrow ? (
        <Link href={link}>
          <span className={`flex items-center  text-caption text-gray-2`}>
            {label}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              height="18px"
              width="18px"
              fill=""
            >
              <path d="M12.6,12L8,7.4L9.4,6l6,6l-6,6L8,16.6L12.6,12Z" />
            </svg>
          </span>
        </Link>
      ) : (
        <span
          className={`font-bold flex items-center  text-caption text-gray-2`}
        >
          {label}
        </span>
      )}
    </>
  );
}
