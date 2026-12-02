"use client";
import RequestCard from "./components/RequestCard.tsx";
import ServiceCard from "./components/ServiceCard.tsx";
import services from "./utils/services.ts";
import Slider from "./components/Slider.tsx";
import TopBar from "./components/TopBar.tsx";
import slides from "./utils/slides.ts";
import requests from "./utils/requests.ts";
import { useState } from "react";

export default function Home() {
  const [activeItem, setActiveItem] = useState(0);
  const [activeSlide, setActiveSlide] = useState(slides[activeItem]);

  const handleSlide = () => {
    if (activeItem !== slides.length - 1) {
      setActiveItem(activeItem + 1);
    } else {
      setActiveItem(0);
    }
    setActiveSlide(slides[activeItem]);
  };
  return (
    <div className="flex flex-col p-10 gap-10 ">
      <TopBar />
      <Slider slide={activeSlide} handleSlide={handleSlide} />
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
