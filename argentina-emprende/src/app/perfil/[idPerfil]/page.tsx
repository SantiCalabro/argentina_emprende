"use client";

import JobsStats from "@/app/components/JobsStats";
import ProfileTopHeader from "@/app/components/ProfileTopHeader";
import Review from "@/app/components/Review";
import ServiceCard from "@/app/components/ServiceCard";
import TopBar from "@/app/components/TopBar";
import IUser from "@/app/interfaces/IUser";
import fetchApi from "@/app/utils/fetchApi";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function page() {
  const [user, setUser] = useState<IUser>();
  const [loading, setLoading] = useState(true);
  const params = useParams();
  useEffect(() => {
    async function fetchUser() {
      const fetchedUser = await fetchApi(`user/${params.idPerfil}`);
      console.log(fetchedUser);
      setUser(fetchedUser);
      setLoading(false);
    }
    fetchUser();

    return () => {
      setLoading(true);
    };
  }, []);

  const allReviews =
    user?.services?.reduce((acc, el) => {
      return acc + (el.review?.length || 0);
    }, 0) ?? 0;

  const handleFiler = () => {};
  return (
    <>
      {!loading && user?.provider_profile.is_available && (
        <div className="flex flex-col p-6 gap-10">
          <TopBar handleFilter={handleFiler} />
          <div className=" flex flex-col">
            <ProfileTopHeader user={user} />
          </div>
          <div className="grid grid-cols-4 gap-6">
            <div className="grid col-span-3  gap-6">
              <div className="about-me flex flex-col">
                <h2 className="text-h2 text-dark font-bold">Sobre mí</h2>
                <p className="text-body text-gray-2">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi
                  quae id similique laudantium maiores maxime tempora iste. Rem,
                  sequi animi. Delectus nesciunt fugit, laborum totam ex ut cum
                  expedita reiciendis.
                </p>
                {!user.cv_url && (
                  <Link
                    className="font-bold text-primary text-caption border border-gray mt-4 w-fit px-4 py-2 rounded-full hover:bg-violet hover:text-white hover:border-violet transition duration-250"
                    href={"/"}
                    target="__blank"
                  >
                    Ver Currículum PDF
                  </Link>
                )}
              </div>
              <div className="flex flex-col gap-4">
                <h2 className="text-h2 text-dark font-bold">
                  {`Reseñas (${allReviews})`}
                </h2>
                {user?.services?.map((el, i) =>
                  el.review.map((el, i) => <Review key={i} review={el} />),
                )}
              </div>

              <div className="flex flex-col gap-4">
                <h2 className="text-h2 text-dark font-bold">
                  {`Servicios de ${user.first_name}`}
                </h2>
                <div className="grid grid-cols-3">
                  {user?.services?.map((el, i) => (
                    <ServiceCard
                      key={i}
                      service={el}
                      category={el.category.name}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="grid col-span-1 ">
              <div className="flex flex-col  gap-6 ">
                <JobsStats rating={4.5} completedJobs={12} />

                <div className="border border-gray rounded-lg p-6 gap-3 flex flex-col">
                  <h3 className="text-h3 text-dark font-bold">Categorías</h3>
                  <div className="flex gap-2">
                    <span className="flex bg-gray-1 rounded-xs border-gray-2 text-tag text-gray-2 w-fit px-2">
                      Plomería
                    </span>
                    <span className="flex bg-gray-1 rounded-xs border-gray-2 text-tag text-gray-2 w-fit px-2">
                      Gasista
                    </span>
                  </div>
                </div>
                <div className="border border-gray rounded-lg p-6 gap-3 flex flex-col">
                  <h3 className="text-h3 text-dark font-bold">
                    Zonas donde trabaja
                  </h3>
                  <div className="flex gap-2">
                    <span className="flex bg-gray-1 rounded-xs border-gray-2 text-tag text-gray-2 w-fit px-2">
                      San Clemente
                    </span>
                    <span className="flex bg-gray-1 rounded-xs border-gray-2 text-tag text-gray-2 w-fit px-2">
                      Las Toninas
                    </span>
                    <span className="flex bg-gray-1 rounded-xs border-gray-2 text-tag text-gray-2 w-fit px-2">
                      San Bernardo
                    </span>
                  </div>
                </div>
                <div className="border border-gray rounded-lg p-6 gap-3 flex flex-col">
                  <h3 className="text-h3 text-dark font-bold">
                    Últimos trabajos completados
                  </h3>
                  <div className="flex flex-col gap-2">
                    <div className="flex w-full items-end justify-between py-2 border-b border-gray">
                      <p className="text-dark text-body">
                        Cambiar el termotanque
                      </p>
                      <span className="text-gray-2 text-body-sm">oct 2026</span>
                    </div>
                    <div className="flex w-full items-end justify-between py-2 border-b border-gray">
                      <p className="text-dark text-body">
                        Pérdida bajo la mesada
                      </p>
                      <span className="text-gray-2 text-body-sm">
                        sept 2026
                      </span>
                    </div>
                    <div className="flex w-full items-end justify-between py-2 border-b border-gray">
                      <p className="text-dark text-body">
                        Instalación de calefón
                      </p>
                      <span className="text-gray-2 text-body-sm">ago 2026</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
