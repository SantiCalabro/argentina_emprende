import Link from "next/link";
import React from "react";

export default function MobileMenuItem({
  label,
  icon,
  link,
  active,
  handleMenu,
}: {
  label: string;
  icon: React.ReactNode;
  link: string;
  active: boolean;
  handleMenu: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <>
      {label !== "Publicar" ? (
        <Link href={link}>
          <div className="flex flex-col justify-center items-center gap-1">
            {icon}
            <p
              className={`text-caption ${active ? "font-bold text-primary font-bold" : "text-gray-2 "}`}
            >
              {label}
            </p>
          </div>
        </Link>
      ) : (
        <div className="flex flex-col justify-content items-center gap-1 bg-gradient  ">
          <button
            name="Publicar"
            onClick={handleMenu}
            className="bg-gradient-brand p-2 rounded-full flex items-center justify-center"
          >
            {icon}
          </button>
          <p className={`text-caption font-bold text-gray-2`}>{label}</p>
        </div>
      )}
    </>
  );
}
