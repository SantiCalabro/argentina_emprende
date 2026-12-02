import React from "react";
import DesktopMenuItem from "./DesktopMenuItem";
import INavigation from "../interfaces/INavigation";

export default function DesktopMenu() {
  const navLinks: INavigation[] = [
    {
      label: "Inicio",
      section: "Explorar",
      isActive: true,
      link: "/",
    },
    {
      label: "Servicios",
      section: "Explorar",
      isActive: true,
      link: "/servicios",
    },
    {
      label: "Pedidos",
      section: "Explorar",
      isActive: true,
      link: "/pedidos",
    },
    {
      label: "Noticias",
      section: "Explorar",
      isActive: true,
      link: "/noticias",
    },
    {
      label: "Compra-venta",
      section: "Explorar",
      isActive: false,
      link: "/compra-venta",
    },
    {
      label: "Comercios",
      section: "Explorar",
      isActive: false,
      link: "/comercios",
    },
    {
      label: "Conversaciones",
      section: "Explorar",
      isActive: false,
      link: "/conversaciones",
    },
    {
      label: "Mis pedidos",
      section: "Mi espacio",
      isActive: true,
      link: "/mis-pedidos",
    },
    {
      label: "Mis postulaciones",
      section: "Mi espacio",
      isActive: true,
      link: "/postulaciones",
    },
    {
      label: "Favoritos",
      section: "Mi espacio",
      isActive: true,
      link: "/favoritos",
    },
  ];
  return (
    <div className="justify-between h-[100vh] sticky top-0 w-[265px] bg-gradient-brand flex flex-col py-6 gap-6">
      <div className="header flex items-center gap-4 px-6">
        <div className="bg-highlight text-background w-[40px] h-[40px] flex items-center justify-center rounded-sm">
          EV
        </div>
        <div className="flex flex-col">
          <p className="text-soft-pink uppercase font-bold text-caption">
            Entre vecinos
          </p>
          <span className="font-bold text-h3 text-background">La Costa</span>
        </div>
      </div>
      <div className="overflow-y-scroll flex flex-col gap-2">
        <div className="explorar flex flex-col w-full px-3  ">
          <span className="px-3 py-2 text-soft-pink uppercase font-bold text-caption">
            Explorar
          </span>
          {navLinks &&
            navLinks.map(
              (el, i) =>
                el.section === "Explorar" && (
                  <DesktopMenuItem element={el} key={i} />
                ),
            )}
        </div>

        <div className="explorar flex flex-col w-full px-3 ">
          <span className="px-3 py-2 text-soft-pink uppercase font-bold text-caption">
            Mi espacio
          </span>
          {navLinks &&
            navLinks.map(
              (el, i) =>
                el.section === "Mi espacio" && (
                  <DesktopMenuItem element={el} key={i} />
                ),
            )}
        </div>
      </div>

      <div className="px-3 gap-4 flex flex-col sticky bottom-0">
        <div className="flex flex-col p-4 gap-2 bg-primary rounded-lg">
          <h3 className="text-background text-h3 font-bold">
            ¿Ofrecés servicios?
          </h3>
          <p className="text-body-sm text-soft-pink">
            Activá tu perfil de emprendedor y aparecé en la sección de
            Servicios.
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
      </div>
    </div>
  );
}
