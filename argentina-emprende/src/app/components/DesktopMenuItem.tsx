import React from "react";
import MarkerIcon from "./icons/MarkerIcon";
import Link from "next/link";
import INavigation from "../interfaces/INavigation";

export default function DesktopMenuItem({ element }: { element: INavigation }) {
  return (
    <>
      <Link href={element.link}>
        <div className=" cursor-pointer flex items-center gap-2 transition duration-300 hover:bg-primary rounded-sm px-3 py-2">
          <MarkerIcon style="w-5 h-5" />
          <span className="text-tag text-background font-bold">
            {element.label}
          </span>
          {!element.isActive && (
            <span className="bg-soft-pink text-highlight px-3 py-1 rounded-full text-caption">
              Pronto
            </span>
          )}
        </div>
      </Link>
    </>
  );
}
