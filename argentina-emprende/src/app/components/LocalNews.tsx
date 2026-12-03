import React from "react";
import INews from "../interfaces/INews";
import NewBox from "./NewBox";
import Link from "next/link";

export default function LocalNews() {
  const news: INews[] = [
    {
      source: "Municipalidad",
      title: "Corte programado de agua en San Clemente el jueves",
      created_at: "hace 3 h",
      link: "/",
    },
    {
      source: "Delegación San Clemente",
      title: "Abre la inscripción a la colonia de verano para chicos",
      created_at: "ayer",
      link: "/",
    },
    {
      source: "Municipalidad",
      title: "Nuevo horario de recolección de residuos en temporada",
      created_at: "hace 2 días",
      link: "/",
    },
    {
      source: "Municipalidad",
      title: "Corte programado de agua en San Clemente el jueves",
      created_at: "3 h",
      link: "/",
    },
  ];
  return (
    <div className="bg-white p-4 rounded-lg border border-gray flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-h2 text-dark font-bold">Noticias locales</h2>
        <Link href="/noticias" className="text-primary font-bold">
          Ver todas
        </Link>
      </div>
      <div className="flex flex-col gap-3">
        {news &&
          news
            .slice(0, 3)
            .map((el, i) => (
              <NewBox
                source={el.source}
                title={el.title}
                created_at={el.created_at}
                link={el.link}
                key={i}
              />
            ))}
      </div>
    </div>
  );
}
