"use client";
import RequestCard from "./components/RequestCard.tsx";
import ServiceCard from "./components/ServiceCard.tsx";

import Slider from "./components/Slider.tsx";
import TopBar from "./components/TopBar.tsx";
import slides from "./utils/slides.ts";
// import requests from "./utils/requests.ts";
import { useEffect, useState } from "react";
import AdsCard from "./components/AdsCard.tsx";
import ShortcutsMenu from "./components/ShortcutsMenu.tsx";
import ChrevronIcon from "./components/icons/ChrevronIcon.tsx";
import Link from "next/link";
import ActivityResume from "./components/ActivityResume.tsx";
import LocalNews from "./components/LocalNews.tsx";
import BestRankedProviders from "./components/BestRankedProviders.tsx";
import fetchApi from "./utils/fetchApi.ts";
import IService from "./interfaces/IService.ts";
import IJob from "./interfaces/IJob.ts";

export default function Home() {
  const [activeItem, setActiveItem] = useState(0);
  const [jobs, setJobs] = useState<IJob[]>([]);
  const [services, setServices] = useState<IService[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    async function fetchServices() {
      const apiServices = await fetchApi(
        "services/community/e141d33f-b2e5-496a-9de8-8fb6d3408a26",
      );
      const apiJobs = await fetchApi(
        "jobs/location/8a0248b7-9b0a-4548-ae3c-c16bfd2d2e47",
      );
      setServices(apiServices);
      setJobs(apiJobs);
      setLoading(false);
    }
    fetchServices();
    return () => {
      setServices([]);
      setJobs([]);
      setLoading(true);
    };
  }, []);
  const handleSlide = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.currentTarget.name === "next") {
      if (activeItem !== slides.length - 1) {
        setActiveItem(activeItem + 1);
      } else {
        setActiveItem(0);
      }
    } else {
      if (activeItem !== 0) {
        setActiveItem(activeItem - 1);
      } else {
        setActiveItem(slides.length - 1);
      }
    }
  };

  const handleFilter = (
    e:
      | React.ChangeEvent<HTMLSelectElement>
      | React.ChangeEvent<HTMLInputElement>
      | React.MouseEvent<HTMLButtonElement>,

    type: string,
  ) => {};
  return (
    <div className="flex flex-col pt-4 pb-24 px-4 md:p-10 gap-10 ">
      <TopBar handleFilter={handleFilter} />
      <div>
        <h2 className="text-display text-dark font-bold">Hola, María</h2>
        <p className="text-gray-2 text-body">Esto pasa hoy en La Costa</p>
      </div>
      <div className="md:grid grid-cols-1 md:grid-cols-3 gap-6 ">
        <div className="md:hidden max-w-[100vw] mb-6 overflow-x-scroll md:max-w-full md:overflow-x-visible  ">
          <ShortcutsMenu />
        </div>
        <div className="md:col-span-2">
          <Slider slide={slides[activeItem]} handleSlide={handleSlide} />
        </div>

        <div className="hidden md:block md:col-span-1">
          <AdsCard />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex flex-col w-full md:col-span-2 gap-20">
          <div className="flex flex-col ">
            <div className="hidden md:block max-w-[100vw] overflow-x-scroll md:max-w-full md:overflow-x-visible  ">
              <ShortcutsMenu />
            </div>
            <div className="flex justify-between md:mt-20 md:mb-0 mb-6">
              <h2 className="text-h2 font-bold md:mb-10">
                Servicios destacados
              </h2>
              <Link
                href="/servicios"
                className="flex items-center md:mt-[-10] text-primary font-bold text-body"
              >
                Ver todo <ChrevronIcon style="fill-primary " />
              </Link>
            </div>
            <div className=" grid gap-4 grid-cols-1 md:grid-cols-3 md:overflow-visible overflow-x-scroll ">
              {services.map((el, i) => (
                <ServiceCard key={i} service={el} category="" />
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex justify-between">
              <h2 className="text-h2 font-bold mb-6">Pedidos en tu zona</h2>
              <Link
                href="/pedidos"
                className="flex items-center mt-[-10] text-primary font-bold text-body"
              >
                Ver todo <ChrevronIcon style="fill-primary " />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2  gap-4 ">
              {jobs &&
                jobs.map((el, i) => <RequestCard key={i} request={el} />)}
            </div>
          </div>
        </div>
        <div className=" flex flex-col gap-8">
          <ActivityResume />
          <LocalNews />
          <BestRankedProviders />
        </div>
      </div>
    </div>
  );
}
