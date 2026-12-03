import React from "react";
import RequestsIcon from "./icons/RequestsIcon";
import LikeIcon from "./icons/LikeIcon";

export default function ActivityResume() {
  return (
    <div className="flex flex-col p-6 rounded-lg gap-4 bg-gray">
      <h2 className="text-h2 text-dark font-bold">Tu actividad</h2>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-soft-pink rounded-lg flex items-center justify-center p-4">
            <RequestsIcon style="fill-primary" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-h3 font-bold text-dark">Mis pedidos</h3>
            <p>2 abiertos · 1 en curso</p>
          </div>
          <p className="bg-highlight px-4 py-2 rounded-full text-white text-body-sm">
            3 nuevas
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-soft-pink rounded-lg flex items-center justify-center p-4">
            <RequestsIcon style="fill-primary" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-h3 font-bold text-dark">Mis postulaciones</h3>
            <p>2 pendientes · 1 leída o</p>
          </div>
          <p className="bg-success-light px-4 py-2 rounded-full text-success text-body-sm">
            1 elegida
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-soft-pink rounded-lg flex items-center justify-center p-4">
            <LikeIcon
              styleActive="fill-primary"
              styleInactive="fill-primary"
              active={false}
            />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-h3 font-bold text-dark">Favoritos</h3>
            <p>6 servicios · 2 pedidos</p>
          </div>
        </div>
      </div>
    </div>
  );
}
