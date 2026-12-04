import React from "react";
import RequestsIcon from "./icons/RequestsIcon";
import LikeIcon from "./icons/LikeIcon";

export default function ActivityResume() {
  return (
    <div className="flex flex-col p-4 rounded-lg gap-4 bg-gray">
      <h3 className="text-h3 text-dark font-bold">Tu actividad</h3>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4 bg-white p-3 rounded-md">
          <div className="bg-soft-pink rounded-sm flex items-center justify-center p-4">
            <RequestsIcon style="fill-primary" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-h3 font-bold text-dark">Mis pedidos</h3>
            <p className="text-caption text-gray-2">2 abiertos · 1 en curso</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white p-3 rounded-md">
          <div className="bg-soft-pink rounded-sm flex items-center justify-center p-4">
            <RequestsIcon style="fill-primary" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-h3 font-bold text-dark">Mis postulaciones</h3>
            <p className="text-caption text-gray-2">2 pendientes · 1 leída </p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-white p-3 rounded-md">
          <div className="bg-soft-pink rounded-sm flex items-center justify-center p-4">
            <LikeIcon
              styleActive="fill-primary"
              styleInactive="fill-primary"
              active={false}
            />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-h3 font-bold text-dark">Favoritos</h3>
            <p className="text-caption text-gray-2">6 servicios · 2 pedidos</p>
          </div>
        </div>
      </div>
    </div>
  );
}
