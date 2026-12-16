"use client";
import BreadCrumbItem from "@/app/components/Base Components/BreadCrumbItem";
import IconWithLabel from "@/app/components/Base Components/IconWithLabel";
import CalendarIcon from "@/app/components/icons/CalendarIcon";
import ClockIcon from "@/app/components/icons/ClockIcon";
import MarkerIcon from "@/app/components/icons/MarkerIcon";
import UsersIcon from "@/app/components/icons/UsersIcon";
import MainTitleSection from "@/app/components/MainTitleSection";
import TopBar from "@/app/components/TopBar";
import IJob from "@/app/interfaces/IJob";
import fetchApi from "@/app/utils/fetchApi";
import { formatTimeAgo } from "@/app/utils/formatTimeAgo";
import Image from "next/image";
import { useParams } from "next/navigation";
import exampleImage from "../../assets/imagen-ejemplo.jpeg";
import React, { useEffect, useState } from "react";
import UserAvatar from "@/app/components/Base Components/UserAvatar";
import Textarea from "@/app/components/Base Components/Textarea";
import PrimaryButtons from "@/app/components/Base Components/Buttons/PrimaryButtons";
import StarIcon from "@/app/components/icons/StarIcon";

export default function page() {
  const params = useParams();
  const [job, setJob] = useState<IJob>();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchData() {
      const results = await fetchApi(`job/${params.jobID}`);
      setJob(results);
      setLoading(false);
    }
    fetchData();
    return () => {
      setLoading(true);
    };
  }, []);
  return (
    <>
      {!loading && job && (
        <div className="p-6 gap-6 flex flex-col">
          <TopBar handleFilter={() => {}} />
          <div className="flex gap-1">
            <BreadCrumbItem label="Trabajos" link="/trabajos" arrow={true} />
            <BreadCrumbItem label={job.title} link="" arrow={false} />
          </div>
          <div className="grid grid-cols-4 gap-10">
            <div className="grid col-span-3 gap-6 border border-gray p-10 rounded-lg ">
              <div className=" flex flex-col">
                <div className="flex gap-2 items-center">
                  <span className="text-overline text-primary uppercase font-bold">
                    {job.category.name}
                  </span>
                  {job.status === "open" && (
                    <span className="text-caption text-primary bg-soft-pink rounded-full px-3 py-2">
                      Abierto
                    </span>
                  )}
                </div>
                <MainTitleSection title={job.title} />
                <div className="flex items-center gap-4 w-full">
                  <IconWithLabel
                    label={[job.location.name]}
                    icon={<MarkerIcon style="fill-gray-2 w-[18px]" />}
                  />
                  <IconWithLabel
                    label={[formatTimeAgo(job.createdAt)]}
                    icon={<ClockIcon style="fill-gray-2 w-[18px]" />}
                  />
                  <IconWithLabel
                    label={[job.deadline ? formatTimeAgo(job.deadline) : ""]}
                    icon={<CalendarIcon style="fill-gray-2 w-[18px]" />}
                  />
                  <IconWithLabel
                    label={["5 postulantes"]}
                    icon={<UsersIcon style="fill-gray-2 w-[18px]" />}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="flex gap-6 justify-between">
                  <div className="h-[150px] w-[100%] flex relative ">
                    <Image
                      src={exampleImage}
                      alt="example image"
                      objectFit="cover"
                      className="rounded-md"
                      fill
                    />
                  </div>
                  <div className="h-[150px] w-[100%] flex relative ">
                    <Image
                      src={exampleImage}
                      alt="example image"
                      objectFit="cover"
                      className="rounded-md"
                      fill
                    />
                  </div>
                  <div className="h-[150px] w-[100%] flex relative ">
                    <Image
                      src={exampleImage}
                      alt="example image"
                      objectFit="cover"
                      className="rounded-md"
                      fill
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-h3 text-dark font-bold">Descripción</h3>
                  <p className="text-body-sm text-gray-2">{job.description}</p>
                </div>
                <div className="border-t border-gray w-full pt-2 flex gap-2 items-center">
                  <UserAvatar
                    firstName={job.user.first_name}
                    lastName={job.user.last_name}
                  />
                  <div className="flex flex-col">
                    <span className="text-dark font-bold text-body-sm">
                      {job.user.first_name} {job.user.last_name}
                    </span>
                    <p className="text-[12px] text-gray-2">
                      {job.location.name}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col p-6 border border-gray rounded-lg gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-display font-bold text-dark">5</span>
                  <p className="text-gray-2 text-caption">
                    postulantes hasta ahora
                  </p>
                </div>
                <Textarea
                  description="Se envía junto con tu perfil, tus servicios y tu portfolio."
                  name="cover-letter"
                  label="Carta de presentación (opcional)"
                  placeholder="Contale por qué sos la persona indicada..."
                  style="h-[150px] mb-2"
                />
              </div>
              <PrimaryButtons
                primaryLabel="Postularme"
                secondaryLabel="Guardar en favoritos"
                vertical={true}
              />
              <div className="flex gap-3 items-center p-4 rounded-lg bg-gray/30">
                <UserAvatar
                  firstName={job.user.first_name}
                  lastName={job.user.last_name}
                />
                <div className="flex flex-col">
                  <span className="text-body-sm font-bold text-dark">
                    Te postulas como Juan Pérez
                  </span>
                  <div className="flex items-center gap-2">
                    <StarIcon count={5} style="" />
                    <p className="text-[12px] text-gray-2">4.8 Plomería</p>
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
