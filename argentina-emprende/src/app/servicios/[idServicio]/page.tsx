"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import fetchApi from "@/app/utils/fetchApi";
import TopBar from "@/app/components/TopBar";
import BreadCrumbItem from "@/app/components/Base Components/BreadCrumbItem";
import IService from "@/app/interfaces/IService";
import ReviewsResume from "@/app/components/Base Components/ReviewsResume";
import MarkerIcon from "@/app/components/icons/MarkerIcon";
import Review from "@/app/components/Review";
import ServiceCard from "@/app/components/ServiceCard";
import Link from "next/link";
import UserAvatar from "@/app/components/Base Components/UserAvatar";
import Image from "next/image";

export default function servicePage() {
  const params = useParams();
  const [service, setService] = useState<IService>();
  const [relatedServices, setRelatedServices] = useState<IService[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function fetchService() {
      const loadedService = await fetchApi(`service/${params.idServicio}`);
      const servicesByUser = await fetchApi(
        `services/user/${loadedService.user.id}`,
      );

      const notCurrentService = servicesByUser.filter(
        (el: IService) => el.id !== service?.id,
      );
      setService(loadedService);
      setRelatedServices(notCurrentService);
      setLoading(false);
    }
    fetchService();

    return () => {
      setLoading(true);
      setRelatedServices([]);
    };
  }, []);

  const handleFilter = (
    e:
      | React.ChangeEvent<HTMLSelectElement>
      | React.ChangeEvent<HTMLInputElement>
      | React.MouseEvent<HTMLButtonElement>,

    type: string,
  ) => {};

  return (
    <>
      {loading === false ? (
        <div className="flex flex-col w-full gap-6 h-full p-6">
          <TopBar handleFilter={handleFilter} />

          {service && (
            <div className="grid grid-cols-3 gap-10">
              <div className="grid col-span-2 h-fit gap-10">
                <div className="flex items-center gap-1 h-fit">
                  <BreadCrumbItem
                    label="Servicios"
                    link="/servicios"
                    arrow={true}
                  />
                  <BreadCrumbItem
                    label={service.category.name}
                    link="/category"
                    arrow={true}
                  />
                  <BreadCrumbItem label={service.title} link="" arrow={false} />
                </div>

                <div className="flex flex-col w-full ">
                  <span className="text-overline uppercase text-primary font-bold">
                    {service.category.name}
                  </span>
                  <h1 className="text-h1 text-dark font-bold">
                    {service.title}
                  </h1>
                  <div className="flex items-center gap-2">
                    <ReviewsResume service={service} />
                    <div className="flex items-center gap-1">
                      <MarkerIcon style="fill-gray-2 w-4 h-4" />
                      <div className="text-caption text-gray-2">
                        Trabaja en{" "}
                        {service.locations.map((el, i) => (
                          <span key={i}>
                            {i === service.locations.length - 1 && " y "}
                            {el.name}
                            {""}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="text-h2 font-bold text-dark">
                    Sobre este servicio
                  </h2>
                  <p className="text-body text-gray-2">{service.description}</p>
                </div>
                <div>
                  {service.service_portfolio.map((el, i) =>
                    el.portfolio.portfolio_images.map((el, i) => (
                      <Image
                        key={i}
                        width={500}
                        height={500}
                        src={el.url}
                        alt="Imagen referencial del servicio"
                        className="rounded-lg"
                      />
                    )),
                  )}
                </div>
                <div className="flex flex-col gap-4">
                  <h2 className="text-h2 font-bold text-dark">
                    Reseñas de {service.user.first_name}{" "}
                    {`(${service.review.length})`}
                  </h2>
                  <div className="flex flex-col">
                    {service.review.map((review, i) => (
                      <Review key={i} review={review} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid col-span-1  gap-10">
                <div className="flex flex-col p-6 gap-4 rounded-lg border border-gray h-fit">
                  <div className="flex items-center  gap-1 ">
                    Desde
                    <span className="text-display font-bold text-dark">
                      ${service.price_from}
                    </span>
                  </div>
                  <p className="text-caption text-gray-2 ">
                    Precio orientativo. El presupuesto final lo acordás con{" "}
                    {service.user.first_name}.
                  </p>
                  <div className="flex flex-col w-full gap-3 border-b border-gray pb-6">
                    <Link
                      href={service.user.whatsapp}
                      className="rounded-full w-full p-4 font-bold text-center bg-primary border border-primary hover:border-primary hover:bg-transparent text-white text-bold text-body-sm hover:text-primary transition duration-250"
                    >
                      Contactar por WhatsApp
                    </Link>
                    <Link
                      href={service.user.whatsapp}
                      className="rounded-full w-full p-4 font-bold text-center border border-gray hover:border-soft-pink hover:bg-soft-pink text-dark text-bold text-body-sm hover:text-primary transition duration-250"
                    >
                      Guardar en favoritos
                    </Link>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <UserAvatar
                        firstName={service.user.first_name}
                        lastName={service.user.first_name}
                      />
                      <div className="flex flex-col ">
                        <span className="text-title font-bold text-dark">
                          {service.user.first_name} {service.user.last_name}
                        </span>
                        <p className="text-gray-2 text-tag">
                          Plomería - Gasista
                        </p>
                      </div>
                    </div>
                  </div>
                  <Link
                    href={`/perfil/usuario/${service.user_id}`}
                    className="font-bold text-body-sm text-primary"
                  >
                    Ver perfil completo
                  </Link>
                </div>
                {relatedServices.length !== 0 && (
                  <div className="flex flex-col gap-1">
                    <h2 className="text-h2 font-bold text-dark">
                      Otros servicios de {service.user.first_name}
                    </h2>
                    {relatedServices.map((el, i) => (
                      <ServiceCard
                        key={i}
                        service={el}
                        category={el.category.name}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div>Cargando</div>
      )}
    </>
  );
}
