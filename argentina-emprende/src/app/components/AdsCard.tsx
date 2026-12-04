import Image from "next/image";
import exampleImage from "../assets/imagen-ejemplo.jpeg";
import React from "react";
import Link from "next/link";

export default function AdsCard() {
  return (
    <div className="flex flex-col bg-highlight-soft rounded-lg p-6">
      <div className="flex flex-col gap-2">
        <p className="uppercase text-caption text-highlight">Auspicio</p>
        <div className="relative rounded-lg overflow-hidden w-full h-[150px]">
          <Image
            src={exampleImage}
            alt="Imagen de ejemplo"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-h3 text-dark font-bold"> Ferretería el Faro</h3>
          <p className="text-body">
            Todo para la temporada: pinturas, herrajes y riego. 10% con tu
            cuenta de Entre Vecinos.
          </p>
          <Link
            className="mt-4 font-bold border border-gray px-4 py-2 rounded-full bg-white hover:bg-primary hover:text-white hover:border-primary transition duration-250 w-fit"
            href="#"
          >
            Ver la promo
          </Link>
        </div>
      </div>
    </div>
  );
}
