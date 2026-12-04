import React from "react";

export default function OffersServices() {
  return (
    <>
      <div className="flex flex-col p-4 gap-2 bg-primary rounded-lg">
        <h3 className="text-background text-h3 font-bold">
          ¿Ofrecés servicios?
        </h3>
        <p className="text-body-sm text-soft-pink">
          Activá tu perfil de emprendedor y aparecé en la sección de Servicios.
        </p>
        <button className=" w-fit px-4 py-1 rounded-full bg-background hover:bg-soft-pink transition duration-300 font-bold text-body-sm font-bold">
          Activar perfil
        </button>
      </div>
      <div className="flex items-center  gap-2 ">
        <div className=" w-8 h-8 rounded-full flex justify-center items-center bg-gray-1">
          SC
        </div>
        <div className="flex flex-col">
          <span className="text-body-sm text-background font-bold">
            Santiago Calabró
          </span>
          <p className="text-caption text-soft-pink">San Clemente del Tuyú</p>
        </div>
      </div>
    </>
  );
}
