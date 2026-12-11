"use client";
import MarkerIcon from "./icons/MarkerIcon";
import LikeIcon from "./icons/LikeIcon";
import IService from "../interfaces/IService";
import { useState } from "react";
import UserAvatar from "./Base Components/UserAvatar";
import Link from "next/link";
import ReviewsResume from "./Base Components/ReviewsResume";

export default function ServiceCard({
  service,
  category,
}: {
  service: IService;
  category: string;
}) {
  const [active, setActive] = useState<boolean>(false);
  const handleToggle = () => {
    setActive((prev) => !active);
  };

  return (
    <div className="flex flex-col border border-gray w-full rounded-lg overflow-hidden shadow-[0_2px_8px_0_rgba(61,0,87,0.06)]  ">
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
      {service && (
        <div className="p-4 flex flex-col gap-2">
          <p className="uppercase text-primary font-bold text-overline">
            {category}
          </p>
          <Link href={`/servicios/${service.id}`}>
            <h3 className="text-title font-bold">{service.title}</h3>
          </Link>
          <Link href={`/perfil/${service.user_id}`}>
            <div className="flex items-center  gap-2">
              <UserAvatar
                initials={`${service.user.first_name.slice(0, 1)}${service.user.last_name.slice(0, 1)}`}
              />
              <span className="text-body-sm">
                {service.user.first_name} {service.user.last_name}
              </span>
            </div>
          </Link>
          <ReviewsResume service={service} />
          <div className="flex flex-col border-t border-gray-1 pt-2">
            <div className="flex items-center gap-2">
              <span className="text-caption">Desde</span>
              <span className="text-title font-bold">
                ${service.price_from}
              </span>
            </div>
            <div className="flex items-center">
              <MarkerIcon style="fill-gray-2 w-4" />
              <span className="text-caption">
                {service.locations[0].name} y {service.locations.length - 1} más
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
