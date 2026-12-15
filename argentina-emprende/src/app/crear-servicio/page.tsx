"use client";
import React from "react";
import TopBar from "../components/TopBar";
import MainTitleSection from "../components/MainTitleSection";

export default function page() {
  const handleFilter = () => {};
  return (
    <div className="p-6 flex flex-col gap-6">
      <TopBar handleFilter={handleFilter} />
      <MainTitleSection
        title="Creá una ficha de servicio"
        description="Es lo que ven los vecinos cuando buscan en Servicios."
        overline="Nuevo servicio"
      />
    </div>
  );
}
