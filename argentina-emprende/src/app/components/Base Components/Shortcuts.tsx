import Link from "next/link";
import React from "react";

export default function Shortcuts({
  icon,
  label,
  link,
  active,
}: {
  icon: React.ReactNode;
  label: string;
  link: string;
  active: boolean;
}) {
  return (
    <Link href={link}>
      <div className="cursor-pointer flex flex-col justify-center items-center gap-2 relative">
        {!active && (
          <p className="text-caption text-highlight bg-soft-pink px-2 py-1 rounded-full absolute top-[-10px] left-8 ">
            Pronto
          </p>
        )}
        <div
          className={` p-4 rounded-lg  ${active ? "bg-soft-pink" : "bg-gray"}`}
        >
          {icon}
        </div>
        <p className="font-bold text-caption text-dark">{label}</p>
      </div>
    </Link>
  );
}
