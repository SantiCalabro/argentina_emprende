"use client";
import React from "react";
import TopBar from "../components/TopBar";
import MainTitleSection from "../components/MainTitleSection";
import Link from "next/link";
import PortfolioCard from "../components/PortfolioCard";
import exampleImage from "../assets/imagen-ejemplo.jpeg";

export default function page() {
  return (
    <div className="flex flex-col p-6 gap-6">
      <TopBar handleFilter={() => {}} />
      <div className="flex items-center justify-between">
        <MainTitleSection
          title="Mi portfolio"
          description="Trabajos que ya hiciste. Podés mostrar cada uno en uno o más servicios."
        />
        <Link
          href="/portfolio/nuevo-portfolio"
          className="px-4 py-2 font-bold text-white bg-primary rounded-full border border-primary hover:bg-transparent hover:text-primary w-fit transition duration-250"
        >
          Nuevo trabajo
        </Link>
      </div>
      <div className="grid grid-cols-3 gap-6">
        <PortfolioCard
          image={exampleImage}
          title="Cambio de cañería de cocina"
          date="octubre 2026"
          pics={4}
        />
        <PortfolioCard
          image={exampleImage}
          title="Cambio de cañería de cocina"
          date="octubre 2026"
          pics={4}
        />
        <PortfolioCard
          image={exampleImage}
          title="Cambio de cañería de cocina"
          date="octubre 2026"
          pics={4}
        />
        <PortfolioCard
          image={exampleImage}
          title="Cambio de cañería de cocina"
          date="octubre 2026"
          pics={4}
        />
        <PortfolioCard
          image={exampleImage}
          title="Cambio de cañería de cocina"
          date="octubre 2026"
          pics={4}
        />
        <PortfolioCard
          image={exampleImage}
          title="Cambio de cañería de cocina"
          date="octubre 2026"
          pics={4}
        />
      </div>
    </div>
  );
}
