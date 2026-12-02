"use client";
import RequestCard from "./components/RequestCard.tsx";
import ServiceCard from "./components/ServiceCard.tsx";
import IRequest from "./interfaces/IRequest.ts";
import IService from "./interfaces/IService.ts";

export default function Home() {
  const requests: IRequest[] = [
    {
      category: "Plomería",
      status: "Abierto",
      title: "Pérdida de agua en el baño",
      description:
        "Gotea la canilla de la ducha y hay humedad en la pared. Necesito que alguien lo revise esta semana.",
      locations: ["San Clemente del Tuyú"],
      created_at: "2 h",
      applicants: 5,
      username: "Santiago Calabró",
      deadline: "Antes del 12 dic",
    },
  ];

  const services: IService[] = [
    {
      category: "Plomería",
      title: "Reparación de pérdidas y destapaciones",
      username: "Juan Pérez",
      ranking: 4.8,
      totalReviews: 26,
      starting_price: 15000,
      locations: ["San Clemente del Tuyú", "Santa Teresita", "Las Toninas"],
    },
    {
      category: "Plomería",
      title: "Reparación de pérdidas y destapaciones",
      username: "Juan Pérez",
      ranking: 4.8,
      totalReviews: 26,
      starting_price: 15.0,
      locations: [
        "San Clemente del Tuyú",
        "Santa Teresita",
        "Las Toninas",
        "Sarasa",
      ],
    },
  ];

  return (
    <div className="flex flex-col p-10 gap-10">
      <div className="flex gap-4">
        {requests.map((el, i) => (
          <RequestCard key={i} request={el} />
        ))}
      </div>
      <div className="flex gap-4">
        {services.map((el, i) => (
          <ServiceCard key={i} service={el} />
        ))}
      </div>
    </div>
  );
}
