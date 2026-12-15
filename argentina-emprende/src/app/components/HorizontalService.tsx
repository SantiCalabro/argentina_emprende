import Image, { StaticImageData } from "next/image";
import React from "react";
import IconWithLabel from "./Base Components/IconWithLabel";
import MarkerIcon from "./icons/MarkerIcon";

export default function HorizontalService({
  image,
  category,
  serviceTitle,
  state,
}: {
  image: StaticImageData;
  category: string;
  serviceTitle: string;
  state: string;
}) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="p-4 border border-gray rounded-md flex gap-3 items-center ">
        <div className="h-[130px] w-[130px] rounded-full border-[2px] border-white flex items-center justify-center p-4 relative ">
          <Image
            src={image}
            className="rounded-sm"
            alt="Avatar image"
            fill
            objectFit="cover"
          />
        </div>
        <div className="flex gap-4 items-center justify-between w-full">
          <div className="flex flex-col gap-2">
            <span className="text-overline uppercase text-primary font-bold">
              {category}
            </span>
            <h3 className="text-dark font-bold text-h3">{serviceTitle}</h3>
            <div className="flex max-w-[300px] gap-1 flex-wrap">
              <IconWithLabel
                label={["San Clemente", "Mar de Ajó", "Las Toninas"]}
                icon={<MarkerIcon style="fill-gray-2 w-4" />}
              />
              <IconWithLabel
                label={["desde $15.000"]}
                icon={<MarkerIcon style="fill-gray-2 w-4" />}
              />
              <IconWithLabel
                label={["3 trabajos de portfolio"]}
                icon={<MarkerIcon style="fill-gray-2 w-4" />}
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            {state === "active" && (
              <span className="py-1 px-2 rounded-xs bg-success-light text-success text-body-sm">
                Activo
              </span>
            )}
            <button className="rounded-full px-4 py-2 border border-gray text-dark font-bold hover:bg-gray transition duration-250">
              Editar
            </button>
            {state === "active" ? (
              <button className="text-primary font-bold">Pausar</button>
            ) : (
              <button className="text-primary font-bold">Reactivar</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
