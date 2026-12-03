"use client";
import RequestCard from "./components/RequestCard.tsx";
import ServiceCard from "./components/ServiceCard.tsx";
import services from "./utils/services.ts";
import Slider from "./components/Slider.tsx";
import TopBar from "./components/TopBar.tsx";
import slides from "./utils/slides.ts";
import requests from "./utils/requests.ts";
import { useState } from "react";
import AdsCard from "./components/AdsCard.tsx";
import ShortcutsMenu from "./components/ShortcutsMenu.tsx";
import ChrevronIcon from "./components/icons/ChrevronIcon.tsx";
import Link from "next/link";
import ActivityResume from "./components/ActivityResume.tsx";
import LocalNews from "./components/LocalNews.tsx";
import BestRankedProviders from "./components/BestRankedProviders.tsx";

export default function Home() {
  const [activeItem, setActiveItem] = useState(0);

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
  return (
    <div className="flex flex-col p-10 gap-10 ">
      <TopBar />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="md:col-span-2">
          <Slider slide={slides[activeItem]} handleSlide={handleSlide} />
        </div>
        <div className="md:col-span-1">
          <AdsCard />
        </div>
      </div>
      <ShortcutsMenu />

      <div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col w-full md:col-span-2 gap-20">
            <div className="flex flex-col">
              <div className="flex justify-between">
                <h2 className="text-h2 font-bold mb-6">Servicios destacados</h2>
                <Link
                  href="/servicios"
                  className="flex items-center mt-[-10] text-primary font-bold text-body"
                >
                  Ver todo <ChrevronIcon style="fill-primary " />
                </Link>
              </div>
              <div className=" flex gap-4 ">
                {services.map((el, i) => (
                  <ServiceCard key={i} service={el} />
                ))}
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex justify-between">
                <h2 className="text-h2 font-bold mb-6">Servicios destacados</h2>
                <Link
                  href="/servicios"
                  className="flex items-center mt-[-10] text-primary font-bold text-body"
                >
                  Ver todo <ChrevronIcon style="fill-primary " />
                </Link>
              </div>
              <div className="flex gap-4">
                {requests.map((el, i) => (
                  <RequestCard key={i} request={el} />
                ))}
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
    </div>
  );
}
