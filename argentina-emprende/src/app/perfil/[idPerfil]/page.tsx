"use client";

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
          <div className="grid grid-cols-3 gap-6">
            <div className="grid col-span-2  gap-6">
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
            <div className="grid col-span-1 border"></div>
          </div>
        </div>
      )}
    </>
  );
}
