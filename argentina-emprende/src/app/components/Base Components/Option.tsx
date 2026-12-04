import React from "react";
import LikeIcon from "../icons/LikeIcon";
import IOption from "@/app/interfaces/IOption";
import Link from "next/link";

export default function Option({ props }: { props: IOption }) {
  return (
    <Link href={props.link}>
      <div className="flex items-center gap-3 rounded-md">
        <div
          className={`${props.active ? "bg-soft-pink" : "bg-gray"} rounded-sm flex items-center justify-center p-2`}
        >
          {props.icon}
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-title font-bold text-dark">{props.label} </span>
          <p className="text-caption text-gray-2">{props.description}</p>
        </div>
      </div>
    </Link>
  );
}
