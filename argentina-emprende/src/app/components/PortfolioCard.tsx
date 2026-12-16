import Image, { StaticImageData } from "next/image";
import React from "react";
import MarkerIcon from "./icons/MarkerIcon";

export default function PortfolioCard({
  image,
  title,
  date,
  pics,
}: {
  image: StaticImageData;
  title: string;
  date: string;
  pics: number;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[200px] w-[full] flex items-center justify-center p-4 relative ">
        <Image
          src={image}
          className="rounded-lg"
          alt="Image example"
          fill
          objectFit="cover"
        />
        <div className="absolute flex gap-1 z-10 text-[12px] items-center px-2 top-[10px] left-[10px] rounded-full bg-white">
          <MarkerIcon style="fill-gray-2 w-[14px]" /> {pics}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-dark font-bold text-h3">
          Cambio de cañería de cocina
        </h3>
        <p className="text-[12px] text-gray-2">noviembre 2026</p>
      </div>
    </div>
  );
}
