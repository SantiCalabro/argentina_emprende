"use client";
import MarkerIcon from "./icons/MarkerIcon";
import StarIcon from "./icons/StarIcon";
import LikeIcon from "./icons/LikeIcon";
import IService from "../interfaces/IService";
import { useState } from "react";

export default function ServiceCard({ service }: { service: IService }) {
  const [active, setActive] = useState<boolean>(false);
  const handleToggle = () => {
    setActive((prev) => !active);
  };
  return (
    <div className="flex flex-col border border-gray w-fit rounded-lg overflow-hidden shadow-[0_2px_8px_0_rgba(61,0,87,0.06)] ">
      <div className="bg-soft-pink h-50 w-full flex justify-end p-4 ">
        <div
          onClick={handleToggle}
          className="bg-background w-fit h-fit p-2 rounded-full cursor-pointer"
        >
          <LikeIcon
            styleActive="fill-gray-3"
            styleInactive="fill-gray-3"
            active={active}
          />
        </div>
      </div>
      <div className="p-6 flex flex-col gap-2">
        <p className="uppercase text-primary font-bold text-overline">
          {service.category}
        </p>
        <h3 className="text-title font-bold">{service.title}</h3>
        <div className="flex items-center  gap-2">
          <div className=" w-8 h-8 rounded-full flex justify-center items-center bg-gray-1">
            JP
          </div>
          <span className="text-body-sm">{service.username}</span>
        </div>
        <div className="flex gap-2 items-center">
          <div className="flex gap-1">
            <StarIcon style="" />
            <StarIcon style="" />
            <StarIcon style="" />
            <StarIcon style="" />
            <StarIcon style="" />
          </div>
          <span className="text">
            {`${service.ranking} ${service.totalReviews}`}{" "}
          </span>
        </div>
        <div className="flex flex-col border-t border-gray-1 pt-2">
          <div className="flex items-center gap-2">
            <span className="text-caption">Desde</span>
            <span className="text-title font-bold">
              ${service.starting_price}
            </span>
          </div>
          <div className="flex items-center">
            <MarkerIcon style="fill-gray-2 w-4" />
            <span className="text-caption">{`${service.locations[0]} y ${service.locations.length - 1} más`}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
