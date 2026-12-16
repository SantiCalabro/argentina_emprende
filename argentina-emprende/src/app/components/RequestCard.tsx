import React from "react";
import MarkerIcon from "./icons/MarkerIcon";
import CalendarIcon from "./icons/CalendarIcon";
import UsersIcon from "./icons/UsersIcon";
import ClockIcon from "./icons/ClockIcon";
import IJob from "../interfaces/IJob";
import { formatTimeAgo } from "../utils/formatTimeAgo";
import Link from "next/link";
import UserAvatar from "./Base Components/UserAvatar";

export default function RequestCard({ request }: { request: IJob }) {
  return (
    <div className="flex flex-col border border-gray w-fit rounded-lg overflow-hidden shadow-[0_2px_8px_0_rgba(61,0,87,0.06)] p-4 gap-4">
      <div className="flex w-full justify-between items-center">
        <span className="uppercase text-primary font-bold text-overline">
          {request.category.name}
        </span>
        {request.status === "open" && (
          <span className=" text-primary text-caption px-3 py-1 rounded-full bg-soft-pink">
            Abierto
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-h3 font-bold text-dark">{request.title}</h3>
        <p className="max-w-[500px] text-body">{request.description}</p>
      </div>
      <div className="flex gap-1 items-center">
        <MarkerIcon style="w-4 fill-gray-2" />
        <span className="text-body-sm">{request.location.name}</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex gap-1 items-center">
          <ClockIcon style="w-4 fill-gray-2" />
          <span className="text-body-sm">
            hace {formatTimeAgo(request.createdAt)}
          </span>
        </div>
        <div className="flex gap-1 items-center">
          <UsersIcon style="w-4 fill-gray-2" />
          <span className="text-body-sm">6 postulantes</span>
        </div>
      </div>
      <div className="border-t border-gray pt-2 flex items-center justify-between">
        <div className="flex items-center  gap-1">
          <Link
            href={`/perfil/${request.user_id}`}
            className="flex items-center gap-2"
          >
            <UserAvatar
              firstName={request.user.first_name}
              lastName={request.user.last_name}
            />
            <span className="text-body-sm font-bold">
              {request.user.first_name} {request.user.last_name}
            </span>
          </Link>
        </div>
        <div className="flex gap-1 items-center">
          <CalendarIcon style="w-4 fill-gray-2 " />
          <span className="text-body text-gray-2">{request.deadline}</span>
        </div>
      </div>
    </div>
  );
}
