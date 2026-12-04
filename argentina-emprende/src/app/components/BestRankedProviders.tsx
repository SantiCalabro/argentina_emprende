import React from "react";
import IServicepProvider from "../interfaces/IServiceProvider";
import ServiceProviderRanking from "./ServiceProviderRanking";

export default function BestRankedProviders() {
  const providers: IServicepProvider[] = [
    {
      firstName: "Santiago ",
      lastName: "Calabró",
      categories: ["Programación", "Diseño Gráfico"],
      ranking: 5,
    },
    {
      firstName: "Martín ",
      lastName: "Sosa",
      categories: ["Electricidad"],
      ranking: 4.9,
    },
    {
      firstName: "Ana ",
      lastName: "Ruiz",
      categories: ["Albañilería"],
      ranking: 4.7,
    },
  ];
  return (
    <div className="bg-white p-4 rounded-lg border border-gray flex flex-col gap-6">
      <h3 className="text-h3 font-bold text-dark">
        Emprendedores mejor calificados
      </h3>
      {providers &&
        providers
          .slice(0, 3)
          .map((el, i) => <ServiceProviderRanking key={i} props={el} />)}
    </div>
  );
}
