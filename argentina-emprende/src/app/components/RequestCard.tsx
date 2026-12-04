import React from "react";
import MarkerIcon from "./icons/MarkerIcon";
import IRequest from "../interfaces/IRequest";
import CalendarIcon from "./icons/CalendarIcon";
import UsersIcon from "./icons/UsersIcon";
import ClockIcon from "./icons/ClockIcon";

export default function RequestCard({ request }: { request: IRequest }) {
  return (
    <div className="flex flex-col border border-gray w-fit rounded-lg overflow-hidden shadow-[0_2px_8px_0_rgba(61,0,87,0.06)] p-4 gap-4">
      <div className="flex w-full justify-between items-center">
        <span className="uppercase text-primary font-bold text-overline">
          {request.category}
        </span>
        <span className=" text-primary text-body-sm px-3 py-1 rounded-full bg-soft-pink">
          {request.status}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-h3 font-bold text-dark">{request.title}</h3>
        <p className="max-w-[500px] text-body">{request.description}</p>
      </div>
      <div className="flex gap-1 items-center">
        <MarkerIcon style="w-4 fill-gray-2" />
        <span className="text-body-sm">{request.locations}</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex gap-1 items-center">
          <ClockIcon style="w-4 fill-gray-2" />
          <span className="text-body-sm">hace {request.created_at}</span>
        </div>
        <div className="flex gap-1 items-center">
          <UsersIcon style="w-4 fill-gray-2" />
          <span className="text-body-sm">{request.applicants} postulantes</span>
        </div>
      </div>
      <div className="border-t border-gray pt-2 flex items-center justify-between">
        <div className="flex items-center  gap-1">
          <div className=" font-bold w-8 h-8 rounded-full flex justify-center items-center bg-gray-1">
            SC
          </div>
          <span className="text-body-sm font-bold">{request.username}</span>
        </div>
        <div className="flex gap-1 items-center">
          <CalendarIcon style="w-4 fill-gray-2 " />
          <span className="text-body text-gray-2">{request.deadline}</span>
        </div>
      </div>
    </div>
  );
}
