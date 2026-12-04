import React from "react";
import CloseIcon from "./icons/CloseIcon";
import CheckIcon from "./icons/CheckIcon";

export default function MobileLocationsSheet({
  handleMenu,
}: {
  handleMenu: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  const localidades: string[] = [
    "Todas las localidades",
    "San Clemente del Tuyú",
    "Las Toninas",
    "Santa Teresita",
    " Mar del Tuyú",
    "La Lucila del Mar",
    "San Bernardo",
    "Mar de Ajó",
  ];
  return (
    <div className="absolute top-0 left-0 flex flex-end bg-primary/60 w-full h-[100vh] z-999">
      <div className="relative">
        <div className="absolute bottom-0 left-0  bg-white flex flex-col px-5 py-6 rounded-tr-lg rounded-tl-lg gap-4 w-[100vw] h-fit">
          <div className="flex items-center justify-between">
            <h3 className="text-h3 font-bold text-dark">Localidad</h3>
            <CloseIcon handleMenu={handleMenu} style="fill-dark" />
          </div>
          <div className="flex flex-col gap-1">
            {localidades &&
              localidades.map((el, i) => (
                <div
                  key={i}
                  className="flex items-center rounded-sm px-3 py-1 active:bg-soft-pink "
                >
                  <input
                    type="radio"
                    key={i}
                    value={el}
                    name={el}
                    className="sr-only  text-body text-dark "
                  />
                  <label
                    className="group flex items-center justify-between w-full cursor-pointer text-body active:text-primary"
                    htmlFor={el}
                  >
                    {el}
                    <CheckIcon style="fill-primary hidden group-active:block w-5" />
                  </label>
                </div>
              ))}
          </div>

          <div className="flex items-center w-full gap-2">
            <button className="w-full py-2 rounded-full border border-gray font-bold text-caption bg-white text-dark">
              Limpiar
            </button>
            <button className="w-full py-2 rounded-full border border-primary font-bold text-caption bg-primary text-white">
              Ver 12 servicios
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
